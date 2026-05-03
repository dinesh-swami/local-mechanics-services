import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  BrushCleaning,
  CalendarCheck2,
  ShieldCheck,
  Sparkles,
  Stars,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";

export default function IndexPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <CalendarCheck2 className="h-8 w-8" />,
      title: "Quick Booking",
      description: "Book services in seconds with our simple and fast booking process",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Expert Professionals",
      description: "Connect with verified and experienced service providers",
    },
    {
      icon: <ShieldCheck className="h-8 w-8" />,
      title: "Safe & Secure",
      description: "Your bookings and payments are fully secured and protected",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Best Prices",
      description: "Competitive pricing from trusted local service providers",
    },
  ];

  const categories = [
    { name: "Plumbing", icon: <Wrench className="h-7 w-7" /> },
    { name: "Cleaning", icon: <BrushCleaning className="h-7 w-7" /> },
    { name: "Repairs", icon: <Sparkles className="h-7 w-7" /> },
    { name: "Premium Care", icon: <Stars className="h-7 w-7" /> },
  ];

  return (
    <div className="w-full overflow-hidden">
      <Header />

      <section className="relative isolate min-h-[92vh] overflow-hidden bg-slate-950 pb-24 pt-20 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.30),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.24),_transparent_28%),linear-gradient(135deg,_#020617,_#0f172a_50%,_#082f49)]" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="py-12">
            <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200 backdrop-blur">
              Advanced local booking platform
            </div>
            <h1 className="mt-8 max-w-4xl font-heading text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
              Premium service discovery that feels fast, modern, and reliable.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Booklio helps customers discover trusted nearby professionals, compare options
              confidently, and complete bookings through a polished experience built for scale.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => navigate("/home")}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-50"
              >
                Explore services <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => navigate("/provider/register")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-lg font-bold text-white transition hover:bg-white/10"
              >
                Become a provider
              </button>
            </div>
          </div>

          <div className="relative pb-8 lg:pb-0">
            <div className="absolute inset-0 rounded-[2rem] bg-cyan-400/20 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl shadow-2xl shadow-cyan-950/30">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Conversion focus</p>
                  <p className="mt-4 text-4xl font-bold">4.9/5</p>
                  <p className="mt-2 text-sm text-slate-300">Average customer satisfaction across listed providers.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Trusted network</p>
                  <p className="mt-4 text-4xl font-bold">5K+</p>
                  <p className="mt-2 text-sm text-slate-300">Professionals ready for home and business requests.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/90 p-6 text-slate-900 sm:col-span-2">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-700">Why it works</p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    {[
                      "Clean search experience",
                      "Role-based dashboards",
                      "Deploy-ready full stack",
                    ].map((item) => (
                      <div key={item} className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-700">Browse smarter</p>
            <h2 className="mt-2 font-heading text-4xl font-bold text-slate-950">Everyday services with a premium presentation</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-500">
            Cleaner discovery means users find what they need faster, which directly improves booking confidence and retention.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="group rounded-[1.75rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-100 hover:shadow-xl hover:shadow-cyan-100/60"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 group-hover:bg-cyan-100">
                {cat.icon}
              </div>
              <h3 className="font-semibold text-slate-900">{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center font-heading text-4xl font-bold text-slate-950">Why Choose Booklio?</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group rounded-[1.75rem] bg-white p-8 shadow-lg shadow-slate-200/70 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-100/60"
              >
                <div className="mb-4 text-cyan-700 transition-transform group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold text-slate-950">{feature.title}</h3>
                <p className="leading-relaxed text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-cyan-600 to-emerald-500 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 font-heading text-4xl font-bold">Launch a smoother customer experience</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-cyan-50">
            A cleaner UI, stronger workflows, and deployment-friendly structure make this a better product for both users and operators.
          </p>
          <button
            onClick={() => navigate("/home")}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-lg font-bold text-slate-950 transition hover:scale-[1.02]"
          >
            Browse Services <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
