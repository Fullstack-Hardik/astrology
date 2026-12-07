import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Input } from "@/components/ui/input";
import { Loader2, Search } from "lucide-react";
import Aurora from "@/components/ui/Aurora";
import { toast } from "sonner";
import api from "@/lib/api";
import { ServiceCard, ServiceItem } from "@/components/ServiceCard";
import { ServiceBookingModal } from "@/components/ServiceBookingModal";

const Services = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const fetchServices = async () => {
      try {
        const response = await api.get("/bookings/services");
        if (isMounted && response.data?.success) {
          setServices(response.data.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch services", error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    fetchServices();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleBookClick = (service: ServiceItem) => {
    const isLoggedIn = !!localStorage.getItem("token");
    if (!isLoggedIn) {
      toast.error("Please login or signup to book a service");
      navigate("/login", { state: { from: "/services" } });
      return;
    }
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleModalOpenChange = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      setSelectedService(null);
    }
  };

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout>
      <section className="relative overflow-hidden py-20 md:py-32 bg-black text-white">
        <div className="absolute inset-0 z-0">
          <Aurora
            colorStops={["#d8b4fe", "#B497CF", "#5227FF"]}
            blend={0.6}
            amplitude={1.5}
            speed={0.5}
          />
        </div>
        <div className="container-narrow relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight drop-shadow-xl mb-6">
            Our Sacred Services
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90 drop-shadow-md mb-8">
            Explore a comprehensive range of spiritual, intuitive, and energy-based healing modalities guided by Nattasha Sharrma.
          </p>
          <div className="relative max-w-md mx-auto z-20">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              className="pl-11 bg-white/10 border-white/20 text-white placeholder:text-white/45 rounded-full"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 min-h-[50vh]">
        <div className="container-full">
          {isLoading ? (
            <div className="flex justify-center items-center h-40">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="text-center text-muted-foreground">
              {searchQuery
                ? "No services match your search."
                : "No services available at the moment."}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredServices.map((service, index) => (
                <ServiceCard
                  key={service._id}
                  service={service}
                  index={index}
                  onBook={handleBookClick}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ServiceBookingModal
        service={selectedService}
        open={isModalOpen}
        onOpenChange={handleModalOpenChange}
      />
    </Layout>
  );
};

export default Services;
