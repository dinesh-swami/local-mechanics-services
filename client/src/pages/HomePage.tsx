import Header from "@/components/Header";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Cards from "@/components/Cards";
import Footer from "@/components/Footer";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState, type KeyboardEvent } from "react";
import apiClient from "@/utilis/apiClient";
import SuggestionPanel from "@/components/SuggestionPanel";
import CategoryArea from "@/components/CategoryArea";
import type { servicesResponse } from "@/types/services";
import { useSelector } from "react-redux";
import Notification from "@/components/Notification";
import type { RootState } from "@/slice/config";

type ServiceCard = servicesResponse["data"]["services"][number] & {
  rating?: number;
  reviews?: unknown[];
};

export default function HomePage() {
  const [data, setData] = useState<ServiceCard[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const user = useSelector((state: RootState) => state.user);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const services = await apiClient.getServices();
        const response = services as servicesResponse;
        if (services) setData(response.data.services);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setIsLoading(false);
      }
    };

    void fetchServices();
  }, []);

  const handleEnterkey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      params.set("query", search);
      navigate(`/search/?${params.toString()}`);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
      <Header />
      {!user?.userData?.address && (
        <Notification text="Please update your address in your profile to access all features." />
      )}
      <main className="grow">
        <section className="relative isolate overflow-hidden px-4 pb-12 pt-10 sm:px-6 lg:px-8">
          <div className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_60%),radial-gradient(circle_at_right,_rgba(16,185,129,0.12),_transparent_35%)]" />
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="inline-flex rounded-full border border-cyan-100 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700 shadow-sm">
                Production-ready booking experience
              </div>
              <h1 className="mt-6 max-w-3xl font-heading text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Find trusted local professionals without the usual booking friction.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Search by category or location, compare trusted providers, and complete bookings
                through a cleaner, faster interface designed for real-world use.
              </p>

              <div className="relative mt-8 max-w-3xl">
                <Field orientation="horizontal" className="w-full">
                  <Input
                    onChange={(e) => setSearch(e.target.value)}
                    value={search}
                    onKeyDown={handleEnterkey}
                    type="search"
                    placeholder="Search services, city, state..."
                    className="h-14 rounded-2xl border-white/70 bg-white/90 pl-5 text-base shadow-xl shadow-slate-200/70 transition placeholder:text-slate-400 focus-visible:ring-cyan-500"
                  />
                </Field>
                {search && <SuggestionPanel search={search} setSearch={setSearch} />}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Verified providers", "Reviewed listings and transparent profiles."],
                ["Fast booking", "Clear service cards and low-friction actions."],
                ["Live deployment ready", "Clean env separation for Vercel and Render."],
                ["Polished UX", "Responsive surfaces, better spacing, better clarity."],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-xl shadow-slate-200/60 backdrop-blur"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700">{title}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryArea />
        </section>

        <section className="mx-auto mt-20 w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-700">Featured services</p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-slate-950">Book confidently</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-500">
              Every card is designed to surface key information quickly so customers can decide
              faster and providers get higher quality booking intent.
            </p>
          </div>

          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-80 rounded-3xl border border-slate-200 bg-white shadow-sm" />
              ))}
            </div>
          ) : data?.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {data.map((service, idx) => (
                <section key={idx}>
                  <Cards service={service} />
                </section>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-slate-900">No services available yet</h3>
              <p className="mt-3 text-sm text-slate-500">
                Add provider services from the dashboard and they will appear here automatically.
              </p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
