import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Privacy Policy | AL-KHUZI",
  description: "AL-KHUZI privacy practices and commitment to data protection.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-14 w-full space-y-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
          Privacy Policy
        </h1>
        <div className="bg-white rounded-2xl border border-secondary p-8 shadow-sm space-y-4 text-xs text-charcoal/80 leading-relaxed">
          <p>
            At <strong>AL-KHUZI</strong>, your privacy and trust are paramount. We collect personal contact information strictly to process and deliver your orders, communicate delivery updates, and provide customized assistance.
          </p>
          <p>
            We will never sell, rent, or trade your personal information to third parties. All order information is transmitted securely and stored in encrypted databases compliant with international standards.
          </p>
          <p>
            For questions regarding your data or to request account deletion, reach out to our privacy desk at <strong>privacy@al-khuzi.com</strong>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

