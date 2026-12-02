import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, Sparkles, Share2, Copy, Check, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { getServiceImageUrl, handleImageError } from "@/lib/utils";
import type { ServiceItem } from "@/components/ServiceCard";
import { ServiceBookingModal } from "@/components/ServiceBookingModal";

function setMetaTag(property: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [service, setService] = useState<ServiceItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchService = async () => {
      if (!slug) return;
      setIsLoading(true);
      try {
        const res = await api.get(`/bookings/services/${encodeURIComponent(slug)}`);
        if (isMounted && res.data?.success && res.data?.data) {
          const data: ServiceItem = res.data.data;
          setService(data);
          document.title = `${data.name} | Divine Wheel of Fortune`;
          setMetaTag("og:title", `${data.name} | Divine Wheel of Fortune`);
          setMetaTag(
            "og:description",
            data.description || `Book ${data.name} at Divine Wheel of Fortune.`
          );
          setMetaTag("og:url", window.location.href);
          if (data.image) {
            setMetaTag("og:image", getServiceImageUrl(data.image));
          }
        }
      } catch (error) {
        console.error("Failed to load service", error);
        if (isMounted) setService(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    fetchService();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleBookClick = () => {
    const isLoggedIn = !!localStorage.getItem("token");
    if (!isLoggedIn) {
      toast.error("Please login or signup to book a service");
      navigate("/login", { state: { from: `/services/${slug}` } });
      return;
    }
    setIsModalOpen(true);
  };

  const handleShare = async () => {
    if (!service) return;
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${service.name} | Divine Wheel of Fortune`,
          text: service.description || `Book ${service.name} at Divine Wheel of Fortune`,
          url: shareUrl,
        });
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
      toast.error("Could not copy link.");
    }
  };

  const whatsappUrl = service
    ? `https://wa.me/?text=${encodeURIComponent(
        `Check out ${service.name} at Divine Wheel of Fortune: ${window.location.href}`
      )}`
    : "#";

  return (
    <Layout>
      <div className="pt-28 pb-20 bg-slate-50 min-h-[70vh]">
        <div className="container max-w-5xl px-4">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Services
          </Link>

          {isLoading ? (
            <div className="flex justify-center items-center h-60">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : !service ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-black/5">
              <h1 className="font-serif text-3xl text-slate-800 mb-3">Service Not Found</h1>
              <p className="text-slate-600 mb-6">
                The service you are looking for may have been removed or is currently unavailable.
              </p>
              <Button asChild>
                <Link to="/services">Browse Services</Link>
              </Button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-sm border border-black/5 overflow-hidden grid md:grid-cols-2">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-gradient-to-br from-purple-100 to-indigo-50 flex items-center justify-center">
                {service.image ? (
                  <img
                    src={getServiceImageUrl(service.image)}
                    alt={service.name}
                    onError={handleImageError}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Sparkles className="w-20 h-20 text-primary/30" />
                )}
              </div>

              <div className="p-8 md:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        service.isActive !== false
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {service.isActive !== false ? "Available" : "Unavailable"}
                    </span>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleShare}
                        className="rounded-full gap-1.5"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : navigator.share ? (
                          <Share2 className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                        {copied ? "Copied" : "Share"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        asChild
                        className="rounded-full gap-1.5 text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                      >
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="w-4 h-4" />
                          WhatsApp
                        </a>
                      </Button>
                    </div>
                  </div>

                  <h1 className="font-serif text-3xl md:text-4xl text-slate-900">
                    {service.name}
                  </h1>

                  <p className="text-2xl font-semibold text-primary">
                    ₹{service.price}
                    {service.duration && (
                      <span className="text-sm font-normal text-slate-500 ml-2">
                        ({service.duration})
                      </span>
                    )}
                  </p>

                  {service.description && (
                    <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                      {service.description}
                    </p>
                  )}
                </div>

                <Button
                  size="lg"
                  className="w-full rounded-full py-6 text-base"
                  disabled={service.isActive === false}
                  onClick={handleBookClick}
                >
                  {service.isActive !== false ? "Book Now" : "Currently Unavailable"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <ServiceBookingModal
        service={service}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </Layout>
  );
}
