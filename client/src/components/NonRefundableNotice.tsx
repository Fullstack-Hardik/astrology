import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface NonRefundableNoticeProps {
  accepted: boolean;
  onAcceptedChange: (accepted: boolean) => void;
  id?: string;
  disabled?: boolean;
}

export function NonRefundableNotice({
  accepted,
  onAcceptedChange,
  id = "accept-non-refundable-policy",
  disabled = false,
}: NonRefundableNoticeProps) {
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50/90 p-4 text-amber-950 shadow-sm">
      <div className="flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-3 text-sm leading-relaxed">
          <p className="font-medium text-amber-950">
            Important: All purchases and service bookings are final and non-refundable, except where required by applicable law. Please review your order carefully before proceeding with payment.
          </p>
          <div className="flex items-start gap-2.5 pt-1">
            <Checkbox
              id={id}
              checked={accepted}
              onCheckedChange={(checked) => onAcceptedChange(checked === true)}
              disabled={disabled}
              className="mt-0.5 border-amber-500 data-[state=checked]:bg-amber-600 data-[state=checked]:border-amber-600"
            />
            <Label
              htmlFor={id}
              className="text-xs sm:text-sm font-medium text-amber-900 leading-snug cursor-pointer select-none"
            >
              I have read and agree to the{" "}
              <Link
                to="/policies"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-700"
              >
                Non-Refundable Policy, Terms &amp; Conditions, and Privacy Policy
              </Link>
              .
            </Label>
          </div>
        </div>
      </div>
    </div>
  );
}
