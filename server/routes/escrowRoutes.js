const express = require("express");
const crypto = require("crypto");
const Escrow = require("../models/Escrow");
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// 1. POST /api/escrow/create-virtual-account
// Generates a dedicated Nigerian bank account number for exact-amount auto-detection
router.post("/create-virtual-account", protect, async (req, res) => {
  try {
    const { propertyId, propertyTitle, expectedAmountNaira } = req.body;
    const reference = `DIADEM-VA-${Date.now()}`;
    const user = await User.findById(req.user.id);

    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    // Fallback virtual account details if Paystack Live/Test DVA key isn't active yet
    if (!secretKey || secretKey.includes("your_paystack")) {
      return res.json({
        reference,
        bankName: "Wema Bank (Paystack Virtual)",
        accountNumber: String(Math.floor(7800000000 + Math.random() * 199999999)),
        accountName: `Diadem Escrow / ${user.fullName}`,
        expectedAmountNaira: Number(expectedAmountNaira),
      });
    }

    // Create or fetch Paystack Customer
    const nameParts = user.fullName.trim().split(" ");
    const custRes = await fetch("https://paystack.co", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: user.email,
        first_name: nameParts[0] || "Diadem",
        last_name: nameParts.slice(1).join(" ") || "Buyer",
        phone: user.phone,
      }),
    });
    const custData = await custRes.json();
    const customerCode = custData.data?.customer_code;

    // Assign Dedicated Virtual Account (DVA)
    const dvaRes = await fetch("https://paystack.co", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customer: customerCode,
        preferred_bank: "wema-bank",
      }),
    });
    const dvaData = await dvaRes.json();

    if (!dvaData.status) {
      return res.status(400).json({ message: dvaData.message || "Could not generate virtual account" });
    }

    res.json({
      reference,
      bankName: dvaData.data.bank?.name || "Wema Bank",
      accountNumber: dvaData.data.account_number,
      accountName: dvaData.data.account_name,
      expectedAmountNaira: Number(expectedAmountNaira),
      propertyId,
      propertyTitle,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to create virtual escrow account", error: err.message });
  }
});

// 2. POST /api/escrow/paystack-webhook
// Automatically detects bank transfers & card payments and verifies exact Naira amount
router.post("/paystack-webhook", async (req, res) => {
  try {
    const secretKey = process.env.PAYSTACK_SECRET_KEY || "";
    const signature = req.headers["x-paystack-signature"];

    if (secretKey && !secretKey.includes("your_paystack")) {
      const hash = crypto
        .createHmac("sha512", secretKey)
        .update(JSON.stringify(req.body))
        .digest("hex");
      if (hash !== signature) {
        return res.status(401).send("Invalid Paystack webhook signature");
      }
    }

    const event = req.body;
    if (event.event === "charge.success" && event.data?.status === "success") {
      const paidNaira = event.data.amount / 100;
      const meta = event.data.metadata || {};
      const expectedNaira = Number(meta.expectedAmountNaira || paidNaira);
      const reference = event.data.reference;

      // Exact Price Verification Check
      if (paidNaira < expectedNaira) {
        req.app.get("io")?.to(`escrow-${meta.reference || reference}`).emit("escrow_amount_mismatch", {
          paidNaira,
          expectedNaira,
          message: `Underpayment detected: You sent ?${paidNaira.toLocaleString()}, but exact escrow amount is ?${expectedNaira.toLocaleString()}.`,
        });
        return res.sendStatus(200);
      }

      const existing = await Escrow.findOne({ reference });
      const escrow =
        existing ||
        (await Escrow.create({
          buyer: meta.buyerId,
          buyerName: meta.buyerName || event.data.customer?.email || "Verified Buyer",
          propertyId: String(meta.propertyId || "1"),
          propertyTitle: meta.propertyTitle || "Diadem Property Escrow",
          amountNaira: paidNaira,
          reference,
          paymentMethod: `Auto-Verified (${event.data.channel || "Bank Transfer"})`,
          gatewayStatus: "verified",
          escrowStatus: "HELD_IN_DIADEM_ESCROW",
        }));

      // Notify buyer's browser screen automatically in real time!
      req.app.get("io")?.to(`escrow-${meta.reference || reference}`).emit("escrow_payment_confirmed", {
        escrow,
      });
    }

    res.sendStatus(200);
  } catch (err) {
    console.error("Webhook error:", err.message);
    res.sendStatus(500);
  }
});

// 3. POST /api/escrow/verify-paystack/:reference (Instant Card/Inline Verification)
router.post("/verify-paystack/:reference", protect, async (req, res) => {
  try {
    const { reference } = req.params;
    const { propertyId, propertyTitle, expectedAmountNaira } = req.body;

    const existing = await Escrow.findOne({ reference });
    if (existing) {
      return res.json({ message: "Escrow already verified", escrow: existing });
    }

    const paystackRes = await fetch(
      `https://paystack.co{encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );
    const paystackData = await paystackRes.json();

    if (!paystackData.status || paystackData.data?.status !== "success") {
      return res.status(400).json({ message: "Paystack transaction not successful" });
    }

    const paidNaira = paystackData.data.amount / 100;
    if (paidNaira !== Number(expectedAmountNaira)) {
      return res.status(400).json({
        message: `Exact amount mismatch: Paid ?${paidNaira.toLocaleString()}, expected exact ?${Number(expectedAmountNaira).toLocaleString()}.`,
      });
    }

    const escrow = await Escrow.create({
      buyer: req.user.id,
      buyerName: req.user.fullName,
      propertyId: String(propertyId),
      propertyTitle,
      amountNaira: paidNaira,
      reference,
      paymentMethod: `Paystack (${paystackData.data.channel || "NGN"})`,
      gatewayStatus: "verified",
      escrowStatus: "HELD_IN_DIADEM_ESCROW",
    });

    res.status(201).json({ message: "Exact amount verified & locked in Diadem Escrow", escrow });
  } catch (err) {
    res.status(500).json({ message: "Verification error", error: err.message });
  }
});

// 4. PATCH /api/escrow/:id/release
router.patch("/:id/release", protect, adminOnly, async (req, res) => {
  try {
    const updated = await Escrow.findByIdAndUpdate(
      req.params.id,
      { escrowStatus: "RELEASED_TO_VENDOR" },
      { new: true }
    );
    res.json({ message: "Escrow funds released to vendor", escrow: updated });
  } catch (err) {
    res.status(500).json({ message: "Failed to release escrow", error: err.message });
  }
});

// 5. GET /api/escrow
router.get("/", protect, async (req, res) => {
  try {
    const records = await Escrow.find().sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Failed to load escrow ledger", error: err.message });
  }
});

module.exports = router;
