"use client";

import React, { useState } from "react";
import {
  Save,
  CheckCircle,
  Building2,
  Phone,
  Mail,
  Truck,
  Sparkles,
  FileText,
} from "lucide-react";
import { StoreSettings } from "@/types/database";
import { updateStoreSettings } from "@/lib/data/store-data";

export function SettingsManager({
  initialSettings,
}: {
  initialSettings: StoreSettings;
}) {
  const [settings, setSettings] = useState<StoreSettings>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSuccess(false);

    try {
      const updated = await updateStoreSettings(settings);
      setSettings(updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      alert("Failed to save settings: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Top Action Header */}
      <div className="flex items-center justify-between pb-4 border-b border-secondary">
        <div>
          <h2 className="font-serif text-lg font-bold text-primary">
            Storefront Configuration & Operations
          </h2>
          <p className="text-xs text-muted-foreground">
            Configure contact details, WhatsApp integration, shipping thresholds, and bank accounts.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-primary text-secondary font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-primary-800 transition-colors flex items-center gap-2 shadow-sm disabled:opacity-50"
        >
          <Save className="w-4 h-4 text-accent" />
          {isSaving ? "Saving Settings..." : "Save All Settings"}
        </button>
      </div>

      {success && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>Website settings updated successfully! Changes are live across the platform.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Brand & Contact Channels */}
        <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
          <h3 className="font-serif text-base font-bold text-primary pb-2 border-b border-secondary flex items-center gap-2">
            <Phone className="w-4 h-4 text-accent" /> Brand & Contact Channels
          </h3>

          <div className="space-y-1">
            <label className="text-xs font-bold text-charcoal">Store Name</label>
            <input
              type="text"
              required
              value={settings.store_name}
              onChange={(e) =>
                setSettings({ ...settings, store_name: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-secondary rounded-lg font-serif font-bold"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-charcoal">Tagline</label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) =>
                setSettings({ ...settings, tagline: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-secondary rounded-lg italic"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                WhatsApp Number (International format)
              </label>
              <input
                type="text"
                required
                value={settings.whatsapp_number}
                onChange={(e) =>
                  setSettings({ ...settings, whatsapp_number: e.target.value })
                }
                placeholder="923001234567"
                className="w-full px-3 py-2 text-xs border border-secondary rounded-lg font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Phone Display
              </label>
              <input
                type="text"
                value={settings.contact_phone}
                onChange={(e) =>
                  setSettings({ ...settings, contact_phone: e.target.value })
                }
                className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-charcoal">
              Support Email
            </label>
            <input
              type="email"
              value={settings.contact_email}
              onChange={(e) =>
                setSettings({ ...settings, contact_email: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-charcoal">
              Boutique Address
            </label>
            <textarea
              rows={2}
              value={settings.store_address}
              onChange={(e) =>
                setSettings({ ...settings, store_address: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
            />
          </div>
        </div>

        {/* Shipping & Announcement Bar */}
        <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
          <h3 className="font-serif text-base font-bold text-primary pb-2 border-b border-secondary flex items-center gap-2">
            <Truck className="w-4 h-4 text-accent" /> Logistics & Announcements
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Standard Shipping Fee (PKR)
              </label>
              <input
                type="number"
                value={settings.shipping_fee}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    shipping_fee: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 text-xs border border-secondary rounded-lg font-bold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Free Shipping Threshold (PKR)
              </label>
              <input
                type="number"
                value={settings.free_shipping_threshold}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    free_shipping_threshold: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 text-xs border border-secondary rounded-lg font-bold"
              />
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-secondary">
            <label className="flex items-center gap-2 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={settings.announcement_enabled}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    announcement_enabled: e.target.checked,
                  })
                }
                className="rounded text-primary h-4 w-4"
              />
              <span className="font-bold text-charcoal">
                Enable Top Announcement Bar
              </span>
            </label>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Announcement Message
              </label>
              <textarea
                rows={2}
                value={settings.announcement_text}
                onChange={(e) =>
                  setSettings({ ...settings, announcement_text: e.target.value })
                }
                className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Instagram URL
              </label>
              <input
                type="text"
                value={settings.instagram_url || ""}
                onChange={(e) =>
                  setSettings({ ...settings, instagram_url: e.target.value })
                }
                className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Facebook URL
              </label>
              <input
                type="text"
                value={settings.facebook_url || ""}
                onChange={(e) =>
                  setSettings({ ...settings, facebook_url: e.target.value })
                }
                className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Bank Transfer Details (Meezan Islamic) */}
        <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
          <h3 className="font-serif text-base font-bold text-primary pb-2 border-b border-secondary flex items-center gap-2">
            <Building2 className="w-4 h-4 text-accent" /> Islamic Bank Account (Manual Checkout)
          </h3>

          <div className="space-y-1">
            <label className="text-xs font-bold text-charcoal">Bank Name</label>
            <input
              type="text"
              value={settings.bank_name}
              onChange={(e) =>
                setSettings({ ...settings, bank_name: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-charcoal">
              Account Title
            </label>
            <input
              type="text"
              value={settings.bank_account_title}
              onChange={(e) =>
                setSettings({ ...settings, bank_account_title: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-secondary rounded-lg font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Account Number
              </label>
              <input
                type="text"
                value={settings.bank_account_number}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    bank_account_number: e.target.value,
                  })
                }
                className="w-full px-3 py-2 text-xs border border-secondary rounded-lg font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">IBAN</label>
              <input
                type="text"
                value={settings.bank_iban}
                onChange={(e) =>
                  setSettings({ ...settings, bank_iban: e.target.value })
                }
                className="w-full px-3 py-2 text-xs border border-secondary rounded-lg font-mono"
              />
            </div>
          </div>
        </div>

        {/* Policies Content */}
        <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
          <h3 className="font-serif text-base font-bold text-primary pb-2 border-b border-secondary flex items-center gap-2">
            <FileText className="w-4 h-4 text-accent" /> Customer Policies
          </h3>

          <div className="space-y-1">
            <label className="text-xs font-bold text-charcoal">
              Return & Exchange Policy
            </label>
            <textarea
              rows={2}
              value={settings.return_policy}
              onChange={(e) =>
                setSettings({ ...settings, return_policy: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-charcoal">
              Privacy Policy
            </label>
            <textarea
              rows={2}
              value={settings.privacy_policy}
              onChange={(e) =>
                setSettings({ ...settings, privacy_policy: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-charcoal">
              Terms & Conditions
            </label>
            <textarea
              rows={2}
              value={settings.terms_conditions}
              onChange={(e) =>
                setSettings({ ...settings, terms_conditions: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-secondary rounded-lg"
            />
          </div>
        </div>
      </div>
    </form>
  );
}

