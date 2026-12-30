import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Sparkles,
} from "lucide-react";
import { getStoreSettings } from "@/lib/data/store-data";
import { ContactForm } from "@/components/common/contact-form";

export const metadata: Metadata = {
  title: "Contact Concierge | AL-KHUZI",
  description: "Connect with the AL-KHUZI concierge for bespoke orders and inquiries.",
};

export default async function ContactPage() {
  const settings = await getStoreSettings();

  const cleanPhone = settings.whatsapp_number.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=Assalam-o-Alaikum%20AL-KHUZI%20Concierge,%20I%20have%20an%20inquiry.`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full space-y-12">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-accent" /> Dedicated Concierge
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
            Contact AL-KHUZI
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/70">
            Our team is at your disposal to guide you on sizing, fragrance notes, and bespoke Ramadan/Eid gift hampers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Contact Details Card */}
          <div className="bg-white rounded-3xl border border-secondary p-8 shadow-sm space-y-6">
            <h2 className="font-serif text-xl font-bold text-primary pb-3 border-b border-secondary">
              Direct Channels
            </h2>

            <div className="space-y-5 text-xs text-charcoal/80">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-primary text-accent flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">Flagship Boutique</h4>
                  <p className="mt-0.5">{settings.store_address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-primary text-accent flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">Direct Line</h4>
                  <p className="mt-0.5">{settings.contact_phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-primary text-accent flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">Email Inquiries</h4>
                  <p className="mt-0.5">{settings.contact_email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-primary text-accent flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">Operating Hours</h4>
                  <p className="mt-0.5">Monday to Saturday: 10:00 AM – 10:00 PM PKT</p>
                  <p className="text-accent-700 font-medium">Sunday: 2:00 PM – 9:00 PM PKT</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-secondary">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#25D366] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white" /> Open Direct WhatsApp Chat
              </a>
            </div>
          </div>

          {/* Client-side Contact Form */}
          <ContactForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
