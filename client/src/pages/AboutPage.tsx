import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Award, Eye, Heart, Target, Zap } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Customer First",
      description: "We prioritize customer satisfaction and deliver exceptional service quality",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Reliable",
      description: "Consistent, dependable service from verified professionals you can trust",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Innovative",
      description: "Leveraging technology to make booking services easier and faster",
    },
  ];

  const stats = [
    { number: "50K+", label: "Users" },
    { number: "5K+", label: "Providers" },
    { number: "10K+", label: "Services" },
    { number: "100K+", label: "Bookings" },
  ];

  return (
    <div className="w-full overflow-hidden">
      <Header />

      <section className="bg-gradient-to-br from-slate-950 via-sky-950 to-cyan-700 pb-20 pt-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">About Booklio</p>
          <h1 className="mb-6 font-heading text-5xl font-bold lg:text-6xl">
            Designed to make local service booking feel dependable.
          </h1>
          <p className="max-w-2xl text-xl text-cyan-50">
            Booklio brings trusted professionals, cleaner discovery, and reliable booking workflows into one experience.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-heading text-4xl font-bold text-slate-950">Our Story</h2>
            <p className="mb-4 text-lg leading-relaxed text-gray-700">
              Booklio was founded in 2023 with a simple mission: to connect people with trusted local service professionals instantly.
            </p>
            <p className="mb-4 text-lg leading-relaxed text-gray-700">
              We began by noticing the gap in the market. Finding a reliable plumber, electrician, or cleaner was too time-consuming and unreliable. We built Booklio to solve this problem.
            </p>
            <p className="text-lg leading-relaxed text-gray-700">
              Today, we have connected thousands of customers with skilled professionals across various service categories. We remain committed to quality, trust, and transparency.
            </p>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-400 to-transparent opacity-30 blur-3xl" />
            <div className="relative rounded-3xl bg-gradient-to-br from-cyan-600 to-slate-900 p-12 text-white">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Eye className="h-8 w-8" />
                  <div>
                    <h3 className="font-bold">Our Vision</h3>
                    <p>Making quality services accessible to everyone</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Target className="h-8 w-8" />
                  <div>
                    <h3 className="font-bold">Our Mission</h3>
                    <p>Connect customers with trusted professionals</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Award className="h-8 w-8" />
                  <div>
                    <h3 className="font-bold">Our Promise</h3>
                    <p>Quality, transparency, and reliability always</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center font-heading text-4xl font-bold text-slate-950">Our Core Values</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value, idx) => (
              <div key={idx} className="group rounded-[1.75rem] bg-white p-8 shadow-lg shadow-slate-200/70 transition-all hover:-translate-y-2 hover:shadow-2xl">
                <div className="mb-4 text-cyan-700 transition-transform group-hover:scale-125">
                  {value.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-950">{value.title}</h3>
                <p className="leading-relaxed text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-cyan-600 to-emerald-500 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center font-heading text-4xl font-bold">By The Numbers</h2>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center transition-transform hover:scale-110">
                <div className="mb-2 text-5xl font-bold">{stat.number}</div>
                <div className="text-lg text-cyan-50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
