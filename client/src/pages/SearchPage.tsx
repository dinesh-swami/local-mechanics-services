import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import apiClient from "@/utilis/apiClient";
import Header from "@/components/Header";
import Cards from "@/components/Cards";
import Footer from "@/components/Footer";
import type { servicesResponse } from "@/types/services";

type ServiceCard = servicesResponse["data"]["services"][number] & {
  rating?: number;
  reviews?: unknown[];
};

export default function SearchPage() {
  const [data, setData] = useState<ServiceCard[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";

  useEffect(() => {
    const fetchServices = async () => {
      setIsLoading(true);
      try {
        const services = await apiClient.getSearchResult(query);
        const response = services as { data: { services: ServiceCard[] } };
        if (services) setData(response.data.services);
      } catch (error) {
        console.error("Error fetching services:", error);
        setData([]);
      } finally {
        setIsLoading(false);
      }
    };

    if (query) {
      void fetchServices();
    } else {
      setData([]);
    }
  }, [query]);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <div className="mx-auto w-full max-w-7xl grow px-4 sm:px-6 lg:px-8">
        <div className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-700">Search results</p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-slate-950">
            {query || "Services"}
          </h1>
          <div className="mt-10">
            {isLoading ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="h-80 rounded-3xl border border-slate-200 bg-white shadow-sm" />
                ))}
              </div>
            ) : data && data.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.map((service, index) => (
                  <Cards key={index} service={service} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
                <h2 className="font-heading text-2xl font-bold text-slate-900">No service found</h2>
                <p className="mt-3 text-sm text-slate-500">
                  Try a different keyword, city, or category to explore more providers.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
