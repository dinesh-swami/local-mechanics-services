import { useState, type ChangeEvent, type FormEvent } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Mail, MapPin, Phone, Send, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormData({ name: "", email: "", subject: "", message: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactMethods = [
    {
      icon: <Mail className="h-8 w-8" />,
      title: "Email",
      content: "dinesh907989@gmail.com",
      description: "We will respond within 24 hours",
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Phone",
      content: "+91 9999999999",
      description: "Monday to Friday, 9am to 6pm",
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Address",
      content: "Churu , rajasthan",
      description: "Visit us at our office",
    },
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Chat",
      content: "Live chat available",
      description: "Instant support during business hours",
    },
  ];

  const faqs = [
    {
      question: "rHow do I sign up as a service provide?",
      answer: "Click on 'Become a Provider' and fill out the registration form. Our team will verify your credentials and get you started.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, debit cards, digital wallets, and bank transfers for your convenience.",
    },
    {
      question: "How do I track my booking?",
      answer: "Once you book a service, you can track its status in real-time through the 'My Bookings' section in your account.",
    },
    {
      question: "What is your cancellation policy?",
      answer: "You can cancel bookings up to 24 hours before the scheduled time for a full refund.",
    },
    {
      question: "Are providers verified and insured?",
      answer: "Yes. All our service providers are background-checked, verified, and carry appropriate insurance coverage.",
    },
    {
      question: "How does the rating system work?",
      answer: "Customers rate providers after service completion. This helps us maintain quality standards and help others find great services.",
    },
  ];

  return (
    <div className="w-full overflow-hidden">
      <Header />

      <section className="bg-gradient-to-br from-slate-950 via-sky-950 to-cyan-700 pb-20 pt-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Contact</p>
          <h1 className="mb-6 font-heading text-5xl font-bold lg:text-6xl">Get In Touch</h1>
          <p className="max-w-2xl text-xl text-cyan-50">
            Have questions? We are here to help. Contact our support team anytime.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {contactMethods.map((method, idx) => (
            <div key={idx} className="group rounded-[1.75rem] bg-gradient-to-br from-cyan-50 to-slate-50 p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-lg">
              <div className="mb-4 text-cyan-700 transition-transform group-hover:scale-125">
                {method.icon}
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-950">{method.title}</h3>
              <p className="mb-2 font-semibold text-slate-800">{method.content}</p>
              <p className="text-sm text-slate-600">{method.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 font-heading text-4xl font-bold text-slate-950">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block font-semibold text-gray-700">Name</label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full rounded-2xl border-slate-200 bg-white px-4 py-3 focus-visible:ring-cyan-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold text-gray-700">Email</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  required
                  className="w-full rounded-2xl border-slate-200 bg-white px-4 py-3 focus-visible:ring-cyan-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold text-gray-700">Subject</label>
                <Input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Message subject"
                  required
                  className="w-full rounded-2xl border-slate-200 bg-white px-4 py-3 focus-visible:ring-cyan-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold text-gray-700">Message</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message"
                  required
                  rows={5}
                  className="w-full rounded-2xl border-slate-200 bg-white px-4 py-3 focus-visible:ring-cyan-500"
                />
              </div>

              <Button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-6 font-bold text-white transition-all hover:bg-slate-800"
              >
                Send Message <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>

              {submitted && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-700">
                  Message sent successfully. We will be in touch soon.
                </div>
              )}
            </form>
          </div>

          <div className="hidden lg:block">
            <div className="relative flex h-full min-h-[600px] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-100 to-slate-100 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-transparent opacity-20" />
              <div className="relative text-center">
                <MapPin className="mx-auto mb-4 h-16 w-16 text-cyan-700" />
                <h3 className="mb-2 text-2xl font-bold text-slate-900">Find Us Here</h3>
                <p className="max-w-xs text-slate-600">
                  Located in the heart of the city. Easy access and convenient parking available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center font-heading text-4xl font-bold text-slate-950">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="group overflow-hidden rounded-[1.5rem] bg-white shadow-md transition-all hover:shadow-lg">
                <details className="cursor-pointer">
                  <summary className="flex items-center justify-between p-6 text-lg font-bold text-slate-800 transition-colors hover:text-cyan-700">
                    {faq.question}
                    <span className="text-2xl transition-transform group-open:rotate-180">+</span>
                  </summary>
                  <div className="border-t border-slate-200 px-6 pb-6 leading-relaxed text-slate-600">
                    {faq.answer}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
