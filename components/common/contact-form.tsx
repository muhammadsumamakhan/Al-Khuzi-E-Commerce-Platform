"use client";

import React, { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white rounded-3xl border border-secondary p-8 shadow-sm space-y-6">
      <h2 className="font-serif text-xl font-bold text-primary pb-3 border-b border-secondary">
        Send a Message
      </h2>

      {submitted ? (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
          JazakAllah Khair! Your message has been received. Our concierge will contact you shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-charcoal">Your Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Tariq Al-Hashmi"
              className="w-full px-3.5 py-2.5 bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-charcoal">Phone / WhatsApp</label>
            <input
              type="tel"
              required
              placeholder="0300 1234567"
              className="w-full px-3.5 py-2.5 bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-charcoal">Subject</label>
            <input
              type="text"
              placeholder="e.g. Sizing inquiry, Custom corporate gift set"
              className="w-full px-3.5 py-2.5 bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-charcoal">Message</label>
            <textarea
              rows={4}
              required
              placeholder="How may our concierge assist you?"
              className="w-full px-3.5 py-2 bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-primary text-secondary font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-primary-800 transition-colors shadow-md"
          >
            Submit Inquiry
          </button>
        </form>
      )}
    </div>
  );
}

