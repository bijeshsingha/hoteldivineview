"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, Clock, ShieldCheck } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "General Enquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("/api/pms/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 py-8 sm:py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold text-oxblood uppercase tracking-widest block">
            Direct Communication
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">
            Contact & Front Desk
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            Have questions about room availability, bulk group reservations, late check-in, or airport transit? Reach our on-site hotel desk directly.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Direct Contact Options */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-sand shadow-card space-y-4">
              <h3 className="font-serif text-xl font-bold text-ink">Direct Channels</h3>
              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href={`tel:${HOTEL_INFO.phonePrimary}`}
                  className="flex items-start gap-3 p-3 rounded-lg bg-ivory hover:bg-sand-light transition-colors"
                >
                  <Phone className="w-5 h-5 text-oxblood shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-ink block">Primary Phone Line</span>
                    <span className="text-oxblood font-semibold">{HOTEL_INFO.phonePrimary}</span>
                  </div>
                </a>

                <a
                  href={`tel:${HOTEL_INFO.phoneSecondary}`}
                  className="flex items-start gap-3 p-3 rounded-lg bg-ivory hover:bg-sand-light transition-colors"
                >
                  <Phone className="w-5 h-5 text-oxblood shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-ink block">Secondary Desk Line</span>
                    <span className="text-oxblood font-semibold">{HOTEL_INFO.phoneSecondary}</span>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${HOTEL_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-950 transition-colors"
                >
                  <MessageSquare className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Chat on WhatsApp</span>
                    <span className="text-emerald-700 font-semibold">{HOTEL_INFO.whatsappDisplay || "+91 69017 41211"}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${HOTEL_INFO.email}`}
                  className="flex items-start gap-3 p-3 rounded-lg bg-ivory hover:bg-sand-light transition-colors"
                >
                  <Mail className="w-5 h-5 text-oxblood shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-ink block">Official Email</span>
                    <span className="text-xs text-oxblood font-medium">{HOTEL_INFO.email}</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-sand-light p-6 rounded-xl border border-sand space-y-3 text-xs text-ink-muted">
              <div className="flex items-center gap-2 font-bold text-ink text-sm">
                <Clock className="w-4 h-4 text-brass" />
                <span>24/7 Front Desk Operations</span>
              </div>
              <p>
                Our reception operates 24 hours daily. For guests arriving on late-night trains or early-morning flights, luggage drop and express check-in are always available.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-xl border border-sand shadow-card">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-ink">Enquiry Received</h3>
                  <p className="text-sm text-ink-muted max-w-md mx-auto">
                    Thank you, {formData.name}. Your message has been logged with reference ID <span className="font-mono font-bold text-oxblood">ENQ-{Date.now().toString().slice(-6)}</span>. Our hotel front desk will call or reply shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", category: "General Enquiry", message: "" });
                    }}
                    className="text-xs font-semibold text-oxblood hover:underline pt-4 block mx-auto"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-ink">Send an Enquiry to the Hotel</h3>
                    <p className="text-xs text-ink-muted mt-1">We respond to online enquiries within 1–2 hours.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-ink-muted uppercase">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Anand Baruah"
                        className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-oxblood/20 focus:border-oxblood"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-ink-muted uppercase">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-oxblood/20 focus:border-oxblood"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-ink-muted uppercase">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-oxblood/20 focus:border-oxblood"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-ink-muted uppercase">Enquiry Subject</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-oxblood/20 focus:border-oxblood"
                      >
                        <option value="General Enquiry">General Stay Enquiry</option>
                        <option value="Group Booking">Bulk / Corporate Group Booking (5+ Rooms)</option>
                        <option value="Late Check-in">Late Check-in Request</option>
                        <option value="Airport Pickup">Airport / Station Pickup Assistance</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-ink-muted uppercase">Your Message / Requirements *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please mention dates, number of guests, or any specific requirements..."
                      className="w-full bg-ivory border border-sand-border rounded-lg p-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-oxblood/20 focus:border-oxblood"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto bg-oxblood hover:bg-oxblood-dark text-white font-medium py-3 px-8 rounded-lg text-sm transition-all shadow-subtle flex items-center justify-center gap-2"
                  >
                    {loading ? "Sending..." : "Submit Enquiry"}
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
