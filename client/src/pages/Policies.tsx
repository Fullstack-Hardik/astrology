import { Layout } from "@/components/Layout";
import Aurora from "@/components/ui/Aurora";
import { AlertTriangle, Mail, Phone, MapPin } from "lucide-react";

export default function Policies() {
  return (
    <Layout>
      <section className="relative overflow-hidden pt-32 pb-16 text-center bg-black text-white">
        <div className="absolute inset-0 z-0">
          <Aurora colorStops={["#3B82F6", "#8B5CF6", "#D946EF"]} blend={0.6} amplitude={1.5} speed={0.5} />
        </div>
        <div className="relative z-10 px-4">
          <p className="text-xs uppercase tracking-[.3em] font-semibold">Divine Wheel of Fortune</p>
          <h1 className="font-serif text-4xl md:text-6xl mt-4 drop-shadow-xl">Policies &amp; Terms</h1>
          <p className="text-white/80 mt-5 max-w-2xl mx-auto text-base md:text-lg drop-shadow">
            Commitment to ethics, transparency, and the sacred space.
          </p>
        </div>
      </section>

      <section className="container max-w-4xl py-12 md:py-20 space-y-12 px-4">
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-amber-950 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-sm md:text-base font-medium leading-relaxed">
            Important: All purchases and service bookings are final and non-refundable, except where required by applicable law. Please review your order carefully before proceeding with payment.
          </p>
        </div>

        <PolicySection title="1. Non-Refundable Policy">
          <p>
            All completed product purchases and service bookings on Divine Wheel of Fortune are final and non-refundable, subject to applicable consumer protection laws.
          </p>
          <p>
            Exceptions apply only in verified cases of:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Duplicate payments caused by technical or gateway errors.</li>
            <li>Defective or transit-damaged products reported with photographic proof within 48 hours of delivery.</li>
            <li>Undelivered orders where fulfillment cannot be completed.</li>
            <li>Failed transactions where an amount was debited without a confirmed order or booking.</li>
          </ul>
        </PolicySection>

        <Divider />

        <PolicySection title="2. Product Purchase Policy">
          <p>
            Due to the sacred and energetic nature of our spiritual products (such as crystals, malas, and rudraksha), we do not accept returns or exchanges once a product has been shipped, ensuring that each item you receive holds pure, uncompromised energy.
          </p>
          <p>
            Please verify product details, quantities, and shipping addresses carefully before completing checkout.
          </p>
        </PolicySection>

        <Divider />

        <PolicySection title="3. Service Booking Policy">
          <p>
            Service bookings (including astrology readings, energy healings, and consultations) are confirmed upon successful payment. Please ensure your contact details and any required birth or consultation details are accurate at the time of booking.
          </p>
        </PolicySection>

        <Divider />

        <PolicySection title="4. Cancellation Policy">
          <p>
            <strong>Session Rescheduling &amp; Cancellations:</strong> We require at least 24 hours&apos; notice if you need to reschedule a booked session. Cancellations or no-shows within 24 hours of the scheduled appointment time are non-refundable.
          </p>
          <p>
            <strong>Product Orders:</strong> Orders cannot be cancelled once dispatched.
          </p>
        </PolicySection>

        <Divider />

        <PolicySection title="5. Shipping and Delivery Policy">
          <p>
            Physical products are shipped to the delivery address provided during checkout. Delivery timelines depend on your location and courier availability. Tracking or order status updates are provided through your account or customer support channels.
          </p>
        </PolicySection>

        <Divider />

        <PolicySection title="6. Payment and Transaction Policy">
          <p>
            All online payments are processed securely through Razorpay. Prices are displayed in the applicable currency at checkout. Orders and service bookings are confirmed only after server-side payment verification succeeds.
          </p>
          <p>
            If a transaction fails or is interrupted, no order or booking is confirmed. In the event of a debited amount for a failed or duplicate transaction, please contact us with your payment reference ID for verification.
          </p>
        </PolicySection>

        <Divider />

        <PolicySection title="7. Privacy Policy">
          <p>
            Your privacy is paramount. Any information shared during a reading, healing session, consultation, or product purchase is held in strict confidence. We do not sell, rent, or distribute your personal details, birth charts, or session information to third parties for marketing purposes.
          </p>
        </PolicySection>

        <Divider />

        <PolicySection title="8. Personal Data Protection">
          <p>
            We collect only the information necessary to fulfill your orders, schedule consultations, and provide customer support (such as name, email, phone number, and shipping address). Payment card and banking details are handled directly by Razorpay and are not stored on our servers.
          </p>
        </PolicySection>

        <Divider />

        <PolicySection title="9. Terms and Conditions">
          <p>
            By accessing or using Divine Wheel of Fortune, placing an order, or booking a service, you agree to abide by these policies and terms. We reserve the right to decline any session or request that violates our ethical boundaries or attempts to infringe upon the free will and privacy of a third party.
          </p>
        </PolicySection>

        <Divider />

        <PolicySection title="10. Astrology and Spiritual Services Disclaimer">
          <p>
            While we provide intuitive guidance, astrology readings, and spiritual counseling with honest intention, our services are for spiritual and personal insight only. They do not constitute and do not replace professional medical, legal, psychological, or financial advice.
          </p>
        </PolicySection>

        <Divider />

        <PolicySection title="11. Customer Support and Contact Information">
          <p>
            For order inquiries, damaged product reports, duplicate payment verification, or session rescheduling, please reach out to us:
          </p>
          <ul className="space-y-3 pt-2 text-slate-700">
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <a href="mailto:nattashasharrma1278@gmail.com" className="hover:text-primary underline">
                nattashasharrma1278@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-primary shrink-0" />
              <a href="https://wa.me/919319121777" target="_blank" rel="noreferrer" className="hover:text-primary underline">
                +91 93191 21777 (WhatsApp)
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-primary shrink-0" />
              <a href="tel:+919876978500" className="hover:text-primary underline">
                +91 98769 78500 (Mobile — Serious Inquiries Only)
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              <span>India, Sessions worldwide</span>
            </li>
          </ul>
        </PolicySection>
      </section>
    </Layout>
  );
}

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl text-slate-800 mb-4">{title}</h2>
      <div className="space-y-3 text-slate-600 leading-relaxed text-base md:text-lg">{children}</div>
    </div>
  );
}

function Divider() {
  return <div className="w-full h-px bg-slate-100" />;
}
