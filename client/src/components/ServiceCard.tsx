import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Share2, Check, Copy, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getServiceImageUrl, handleImageError } from "@/lib/utils";
import { toast } from "sonner";

export type ServiceItem = {
  _id: string;
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  price: number;
  duration?: string;
  isActive?: boolean;
};

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  onBook: (service: ServiceItem) => void;
}

export function ServiceCard({ service, index, onBook }: ServiceCardProps) {
  const [copied, setCopied] = useState(false);
  const serviceSlug = service.slug || service._id;
  const shareUrl = `${window.location.origin}/services/${serviceSlug}`;
  const isAvailable = service.isActive !== false;

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const shareData = {
      title: `${service.name} | Divine Wheel of Fortune`,
      text: service.description
        ? `${service.name} - ${service.description.slice(0, 100)}`
        : `Book ${service.name} at Divine Wheel of Fortune`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err: any) {
        if (err?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Service link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link. Please copy from the address bar.");
    }
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `Check out ${service.name} at Divine Wheel of Fortune: ${shareUrl}`
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 8) * 0.08 }}
      className="group flex flex-col bg-white rounded-3xl shadow-sm border border-black/5 overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      <Link
        to={`/services/${serviceSlug}`}
        className="relative aspect-[4/3] bg-gradient-to-br from-purple-100 to-indigo-50 flex items-center justify-center overflow-hidden"
      >
        {service.image ? (
          <img
            src={getServiceImageUrl(service.image)}
            alt={service.name}
            loading="lazy"
            decoding="async"
            onError={handleImageError}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <Sparkles className="w-16 h-16 text-primary/30 group-hover:scale-110 group-hover:text-primary/50 transition-transform duration-500 z-0" />
          </>
        )}
        <span
          className={`absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide ${
            isAvailable
              ? "bg-emerald-500/90 text-white"
              : "bg-slate-700/90 text-white"
          }`}
        >
          {isAvailable ? "Available" : "Unavailable"}
        </span>
      </Link>

      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <Link to={`/services/${serviceSlug}`} className="flex-1">
              <h3 className="font-serif text-xl font-medium leading-tight group-hover:text-primary transition-colors">
                {service.name}
              </h3>
            </Link>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleShare}
                title="Share service"
                aria-label={`Share ${service.name}`}
                className="p-2 rounded-full text-slate-500 hover:text-primary hover:bg-purple-50 transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : navigator.share ? (
                  <Share2 className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on WhatsApp"
                aria-label={`Share ${service.name} on WhatsApp`}
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded-full text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <p className="text-sm mb-4 font-medium text-primary">
            ₹{service.price}{" "}
            {service.duration && (
              <span className="text-xs opacity-75 ml-1">({service.duration})</span>
            )}
          </p>

          {service.description && (
            <p className="text-sm text-slate-600 mb-4 line-clamp-3">
              {service.description}
            </p>
          )}
        </div>

        <Button
          className="w-full rounded-full mt-auto group-hover:bg-primary transition-colors"
          variant="outline"
          disabled={!isAvailable}
          onClick={() => onBook(service)}
        >
          {isAvailable ? "Book Now" : "Currently Unavailable"}
        </Button>
      </div>
    </motion.div>
  );
}
