import { useState, useEffect } from "react";
import { Lock, Landmark, CreditCard, ShieldCheck, Building } from "lucide-react";
import { apiRequest, socket } from "../Services/api";
import VirtualTransferBox from "./VirtualTransferBox";
import EscrowConfirmedCard from "./EscrowConfirmedCard";

export default function EscrowPaymentForm({
  property,
  totalAmount,
  escrowStep,
  setEscrowStep,
}) {
  const [paymentMethod, setPaymentMethod] = useState("direct_bank");
  const [virtualAccount, setVirtualAccount] = useState(null);
  const [escrowRef, setEscrowRef] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const loggedInUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("diadem_user")) || {};
    } catch {
      return {};
    }
  })();

  const formattedExactAmount = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(totalAmount);

  useEffect(() => {
    if (paymentMethod !== "transfer" || escrowStep > 0) return;
    setLoading(true);
    setError("");
    apiRequest("/escrow/create-virtual-account", {
      method: "POST",
      body: JSON.stringify({
        propertyId: property.id,
        propertyTitle: property.title,
        expectedAmountNaira: totalAmount,
      }),
    })
      .then((data) => {
        setVirtualAccount(data);
        socket.connect();
        socket.emit("join_room", `escrow-${data.reference}`);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [paymentMethod, property.id, property.title, totalAmount, escrowStep]);

  useEffect(() => {
    socket.on("escrow_payment_confirmed", ({ escrow }) => {
      setEscrowRef(escrow.reference || escrow._id);
      setEscrowStep(1);
    });
    socket.on("escrow_amount_mismatch", ({ message }) => setError(message));

    return () => {
      socket.off("escrow_payment_confirmed");
      socket.off("escrow_amount_mismatch");
    };
  }, [setEscrowStep]);

  const handleCopyAccount = () => {
    if (!virtualAccount?.accountNumber) return;
    navigator.clipboard.writeText(virtualAccount.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePayWithPaystack = (channels) => {
    setError("");
    const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;

    if (!window.PaystackPop || !publicKey || publicKey.includes("your_paystack")) {
      setError("Add your VITE_PAYSTACK_PUBLIC_KEY in diadem/.env to launch Paystack bank & card checkout.");
      return;
    }

    const handler = window.PaystackPop.setup({
      key: publicKey,
      email: loggedInUser.email || "buyer@diadem.com.ng",
      amount: totalAmount * 100,
      currency: "NGN",
      channels,
      ref: `DIADEM_${Date.now()}`,
      metadata: {
        buyerId: loggedInUser.id,
        buyerName: loggedInUser.fullName,
        propertyId: property.id,
        propertyTitle: property.title,
        expectedAmountNaira: totalAmount,
      },
      callback: async (response) => {
        try {
          setLoading(true);
          const res = await apiRequest(`/escrow/verify-paystack/${response.reference}`, {
            method: "POST",
            body: JSON.stringify({
              propertyId: property.id,
              propertyTitle: property.title,
              expectedAmountNaira: totalAmount,
            }),
          });
          setEscrowRef(res.escrow?.reference || response.reference);
          setEscrowStep(1);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
    });

    handler.openIframe();
  };

  return (
    <section className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
      <header className="border-b border-slate-100 pb-5 mb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d4a843]">
          <Lock className="w-3.5 h-3.5" />
          Automated Naira Escrow Checkout
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0d3b2e] mt-1">
          Approve &amp; Pay Exact Escrow Amount
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Authorize direct debit from your Nigerian bank account, pay with your Verve/Mastercard/Visa card, or transfer to your escrow account.
        </p>
      </header>

      {error && (
        <p className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      {escrowStep > 0 ? (
        <EscrowConfirmedCard
          escrowRef={escrowRef}
          escrowStep={escrowStep}
          setEscrowStep={setEscrowStep}
          formattedExactAmount={formattedExactAmount}
          property={property}
        />
      ) : (
        <div className="space-y-6">
          <fieldset className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: "direct_bank", label: "Direct Bank Debit (OTP)", icon: Building },
              { id: "card", label: "Verve / Mastercard / Visa", icon: CreditCard },
              { id: "transfer", label: "Instant Bank Transfer", icon: Landmark },
            ].map((method) => {
              const Icon = method.icon;
              const active = paymentMethod === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id)}
                  className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer ${
                    active
                      ? "border-[#0d3b2e] bg-emerald-50/50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <Icon className="w-5 h-5 text-[#0d3b2e] mb-2" />
                  <strong className="block text-xs font-bold text-slate-900">
                    {method.label}
                  </strong>
                </button>
              );
            })}
          </fieldset>

          {paymentMethod === "direct_bank" && (
            <div className="space-y-4">
              <p className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                Select your Nigerian bank (GTBank, Zenith, Access, UBA, First Bank, Kuda, etc.) and approve the <strong>{formattedExactAmount}</strong> debit with your bank OTP. Diadem confirms automatically.
              </p>
              <button
                type="button"
                disabled={loading}
                onClick={() => handlePayWithPaystack(["bank"])}
                className="w-full py-3.5 px-6 rounded-xl bg-[#0d3b2e] hover:bg-[#145240] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#d4a843]" />
                {loading ? "Verifying Bank Debit..." : `Approve Direct Bank Debit (${formattedExactAmount})`}
              </button>
            </div>
          )}

          {paymentMethod === "card" && (
            <div className="space-y-4">
              <p className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                Pay <strong>{formattedExactAmount}</strong> securely with your Nigerian <strong>Verve, Mastercard, or Visa</strong> debit/credit card. Confirmation happens automatically upon PIN/OTP approval.
              </p>
              <button
                type="button"
                disabled={loading}
                onClick={() => handlePayWithPaystack(["card"])}
                className="w-full py-3.5 px-6 rounded-xl bg-[#d4a843] hover:bg-[#c29735] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                {loading ? "Verifying Card Payment..." : `Pay ${formattedExactAmount} with Bank Card`}
              </button>
            </div>
          )}

          {paymentMethod === "transfer" && (
            <VirtualTransferBox
              loading={loading}
              virtualAccount={virtualAccount}
              formattedExactAmount={formattedExactAmount}
              copied={copied}
              onCopy={handleCopyAccount}
            />
          )}
        </div>
      )}
    </section>
  );
}
