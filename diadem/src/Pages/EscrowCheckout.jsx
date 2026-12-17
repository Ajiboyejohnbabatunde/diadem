import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { MOCK_PROPERTIES } from "../data/mockData";
import EscrowSummaryCard from "../components/EscrowSummaryCard";
import EscrowPaymentForm from "../components/EscrowPaymentForm";

export default function EscrowCheckout() {
  const { id } = useParams();
  const [escrowStep, setEscrowStep] = useState(0);

  const property =
    MOCK_PROPERTIES.find((item) => String(item.id) === String(id)) ||
    MOCK_PROPERTIES[0];

  const serviceFee = Math.round(property.price * 0.015);
  const totalAmount = property.price + serviceFee;

  return (
    <section className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="mb-6">
          <Link
            to={`/property/${property.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0d3b2e] hover:text-[#d4a843] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Property Details
          </Link>
        </nav>

        <article className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <EscrowPaymentForm
            property={property}
            totalAmount={totalAmount}
            escrowStep={escrowStep}
            setEscrowStep={setEscrowStep}
          />
          <EscrowSummaryCard property={property} escrowStep={escrowStep} />
        </article>
      </main>
    </section>
  );
}
