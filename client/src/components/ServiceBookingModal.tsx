import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { loadRazorpayScript, PaymentState } from "@/lib/razorpay";
import { NonRefundableNotice } from "@/components/NonRefundableNotice";
import type { ServiceItem } from "@/components/ServiceCard";

interface ServiceBookingModalProps {
  service: ServiceItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const INITIAL_FORM = {
  name: "",
  mobile: "",
  email: "",
  address: "",
  notes: "",
};

export function ServiceBookingModal({
  service,
  open,
  onOpenChange,
}: ServiceBookingModalProps) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [paymentState, setPaymentState] = useState<PaymentState>("Idle");

  const isBusy =
    paymentState === "Creating Order" ||
    paymentState === "Opening Gateway" ||
    paymentState === "Processing" ||
    paymentState === "Verifying";

  useEffect(() => {
    if (!open) {
      setPolicyAccepted(false);
      setPaymentState("Idle");
    }
  }, [open]);

  const handlePaymentSuccess = async (response: any) => {
    setPaymentState("Verifying");
    try {
      const verifyRes = await api.post("/bookings/verify-payment", {
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature,
      });

      if (verifyRes.data?.success) {
        setPaymentState("Success");
        toast.success("Booking confirmed successfully!");
        setFormData(INITIAL_FORM);
        setPolicyAccepted(false);
        onOpenChange(false);
      } else {
        setPaymentState("Failed");
        toast.error(
          verifyRes.data?.error?.message || "Payment verification failed. Please contact support."
        );
      }
    } catch (error: any) {
      setPaymentState("Failed");
      const msg =
        error?.response?.data?.error?.message ||
        "Payment verification failed. If amount was debited, please contact support.";
      toast.error(msg);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!service || isBusy) return;

    if (!policyAccepted) {
      toast.error("Please accept the Non-Refundable Policy and Terms before proceeding.");
      return;
    }

    setPaymentState("Creating Order");

    try {
      const [sdkLoaded, orderResponse] = await Promise.all([
        loadRazorpayScript(),
        api.post("/bookings/create-order", {
          customerName: formData.name.trim(),
          mobile: formData.mobile.trim(),
          email: formData.email.trim(),
          notes: formData.notes.trim(),
          address: formData.address.trim(),
          serviceId: service._id,
          policyAccepted: true,
        }),
      ]);

      if (!sdkLoaded) {
        setPaymentState("Failed");
        toast.error("Razorpay SDK failed to load. Please check your internet connection.");
        return;
      }

      if (!orderResponse.data?.success || !orderResponse.data?.data?.razorpayOrderId) {
        setPaymentState("Failed");
        toast.error(orderResponse.data?.error?.message || "Failed to initiate booking.");
        return;
      }

      const { razorpayOrderId, amount, key } = orderResponse.data.data;
      const razorpayKey = key || import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        setPaymentState("Failed");
        toast.error("Payment gateway is not configured. Please contact support.");
        return;
      }

      setPaymentState("Opening Gateway");

      const options = {
        key: razorpayKey,
        amount: Math.round(amount * 100),
        currency: "INR",
        name: "Divine Wheel Of Fortune",
        description: `Booking for ${service.name}`,
        order_id: razorpayOrderId,
        handler: function (response: any) {
          setPaymentState("Processing");
          handlePaymentSuccess(response);
        },
        prefill: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          contact: formData.mobile.trim(),
        },
        theme: {
          color: "#9333ea",
        },
        modal: {
          ondismiss: function () {
            setPaymentState((prev) => {
              if (prev === "Opening Gateway" || prev === "Processing") {
                toast.info("Payment was cancelled.");
                return "Cancelled";
              }
              return prev;
            });
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.on("payment.failed", function (response: any) {
        setPaymentState("Failed");
        const reason = response?.error?.description || "Payment failed. Please try again.";
        toast.error(reason);
      });
      paymentObject.open();
    } catch (error: any) {
      setPaymentState("Failed");
      const status = error?.response?.status;
      if (status === 401) {
        toast.error("Your session has expired. Please log in again.");
      } else {
        const backendMessage =
          error?.response?.data?.error?.message ||
          "An error occurred while creating the booking. Please try again.";
        toast.error(backendMessage);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={isBusy ? undefined : onOpenChange}>
      <DialogContent className="sm:max-w-[460px]">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Book Service</DialogTitle>
          <DialogDescription>
            You are booking <strong>{service?.name}</strong>{" "}
            {service?.price ? `(₹${service.price})` : ""}. Provide your details below.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-2 max-h-[75vh] overflow-y-auto px-1">
          <div className="grid gap-2">
            <Label htmlFor="booking-name">Full Name</Label>
            <Input
              id="booking-name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Jane Doe"
              disabled={isBusy}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="booking-mobile">Mobile Number</Label>
            <Input
              id="booking-mobile"
              required
              type="tel"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              placeholder="10-digit number"
              disabled={isBusy}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="booking-email">Email</Label>
            <Input
              id="booking-email"
              required
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="jane@example.com"
              disabled={isBusy}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="booking-address">Address / Location</Label>
            <Input
              id="booking-address"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Your address"
              disabled={isBusy}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="booking-notes">Notes / Purpose (Optional)</Label>
            <Input
              id="booking-notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any specific requirements?"
              disabled={isBusy}
            />
          </div>

          <NonRefundableNotice
            accepted={policyAccepted}
            onAcceptedChange={setPolicyAccepted}
            id="service-booking-policy-accept"
            disabled={isBusy}
          />

          <Button type="submit" className="w-full mt-1" disabled={isBusy || !policyAccepted}>
            {isBusy ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                {paymentState}...
              </>
            ) : (
              "Proceed to Payment"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
