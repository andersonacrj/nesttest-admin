// CreateOrderForm component for registering a new lab test order.
// This form collects patient information, test order details, and lab info.
// Submitting the form would typically send data to an API endpoint to be
// persisted in the database. The component uses the same color palette and
// spacing as the dashboard.

"use client";

import { User, Mail, MapPin, Barcode, FlaskConical } from "lucide-react";
import { useState } from "react";

export default function CreateOrderForm() {
  const [loading, setLoading] = useState(false);
  // Simple form state; in a real app you might use useForm or react-hook-form.
  const [form, setForm] = useState({
    patientName: "",
    patientEmail: "",
    patientAddress: "",
    barcode: "",
    tests: "",
    labName: "",
    labAddress: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // In a real implementation, send data to an API.
      // Example:
      // await fetch("/api/orders", { method: "POST", body: JSON.stringify(form) });
      alert("Order created: " + JSON.stringify(form, null, 2));
      setForm({
        patientName: "",
        patientEmail: "",
        patientAddress: "",
        barcode: "",
        tests: "",
        labName: "",
        labAddress: "",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Patient Name */}
        <div className="flex flex-col">
          <label htmlFor="patientName" className="text-sm text-[var(--muted)] flex items-center gap-1 mb-1">
            <User className="h-4 w-4" /> Patient Name
          </label>
          <input
            id="patientName"
            name="patientName"
            type="text"
            required
            value={form.patientName}
            onChange={handleChange}
            className="h-10 px-3 rounded-md border border-[var(--line)] bg-[var(--bg)] focus:outline-none"
            placeholder="John Doe"
          />
        </div>
        {/* Patient Email */}
        <div className="flex flex-col">
          <label htmlFor="patientEmail" className="text-sm text-[var(--muted)] flex items-center gap-1 mb-1">
            <Mail className="h-4 w-4" /> Patient Email
          </label>
          <input
            id="patientEmail"
            name="patientEmail"
            type="email"
            required
            value={form.patientEmail}
            onChange={handleChange}
            className="h-10 px-3 rounded-md border border-[var(--line)] bg-[var(--bg)] focus:outline-none"
            placeholder="john@example.com"
          />
        </div>
        {/* Patient Address */}
        <div className="md:col-span-2 flex flex-col">
          <label htmlFor="patientAddress" className="text-sm text-[var(--muted)] flex items-center gap-1 mb-1">
            <MapPin className="h-4 w-4" /> Patient Address
          </label>
          <textarea
            id="patientAddress"
            name="patientAddress"
            required
            value={form.patientAddress}
            onChange={handleChange}
            className="min-h-[60px] px-3 py-2 rounded-md border border-[var(--line)] bg-[var(--bg)] focus:outline-none"
            placeholder="123 Main St, Anytown, CA 12345"
          />
        </div>
        {/* Barcode */}
        <div className="flex flex-col">
          <label htmlFor="barcode" className="text-sm text-[var(--muted)] flex items-center gap-1 mb-1">
            <Barcode className="h-4 w-4" /> Barcode
          </label>
          <input
            id="barcode"
            name="barcode"
            type="text"
            required
            value={form.barcode}
            onChange={handleChange}
            className="h-10 px-3 rounded-md border border-[var(--line)] bg-[var(--bg)] focus:outline-none"
            placeholder="1234567890"
          />
        </div>
        {/* Tests Ordered */}
        <div className="flex flex-col">
          <label htmlFor="tests" className="text-sm text-[var(--muted)] flex items-center gap-1 mb-1">
            <FlaskConical className="h-4 w-4" /> Tests Ordered
          </label>
          <input
            id="tests"
            name="tests"
            type="text"
            required
            value={form.tests}
            onChange={handleChange}
            className="h-10 px-3 rounded-md border border-[var(--line)] bg-[var(--bg)] focus:outline-none"
            placeholder="COVID PCR, Flu A/B"
          />
        </div>
        {/* Lab Name */}
        <div className="flex flex-col">
          <label htmlFor="labName" className="text-sm text-[var(--muted)] flex items-center gap-1 mb-1">
            <FlaskConical className="h-4 w-4" /> Lab Name
          </label>
          <input
            id="labName"
            name="labName"
            type="text"
            required
            value={form.labName}
            onChange={handleChange}
            className="h-10 px-3 rounded-md border border-[var(--line)] bg-[var(--bg)] focus:outline-none"
            placeholder="ABC Diagnostics"
          />
        </div>
        {/* Lab Address */}
        <div className="flex flex-col">
          <label htmlFor="labAddress" className="text-sm text-[var(--muted)] flex items-center gap-1 mb-1">
            <MapPin className="h-4 w-4" /> Lab Address
          </label>
          <input
            id="labAddress"
            name="labAddress"
            type="text"
            required
            value={form.labAddress}
            onChange={handleChange}
            className="h-10 px-3 rounded-md border border-[var(--line)] bg-[var(--bg)] focus:outline-none"
            placeholder="456 Lab Rd, Labtown, NY 54321"
          />
        </div>
      </div>
      <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary px-4 py-2"
          >
            {loading ? "Creating…" : "Create Order"}
          </button>
      </div>
    </form>
  );
}