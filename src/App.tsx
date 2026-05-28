import ScrollExpandMedia from "./components/ui/scroll-expansion-hero";
import SplineReveal from "./components/ui/spline-reveal";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

export default function App() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#F5F1E8] overflow-x-hidden">
      {/* Ambient Background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-[-10%] top-[-10%] h-[40rem] w-[40rem] rounded-full bg-[#B9975B]/10 blur-3xl" />

        <div className="absolute bottom-[-20%] right-[-10%] h-[35rem] w-[35rem] rounded-full bg-[#F5F1E8]/5 blur-3xl" />

        <div className="noise" />
      </div>

      {/* Navigation */}
      <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-3">
          <div className="font-serif text-5xl text-[#B9975B]">
            W
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#F5F1E8]/80">
              Wilmg Studios
            </p>
          </div>
        </div>

        <div className="hidden gap-8 text-xs uppercase tracking-[0.25em] text-[#F5F1E8]/60 md:flex">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Scroll Expansion Hero */}
      <ScrollExpandMedia
        mediaType="spline"
        mediaSrc="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
        bgImageSrc="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1920&auto=format&fit=crop"
        title="Impossible Experiences"
        date="Wilmg Studios"
        scrollToExpand="Scroll to enter"
        textBlend
>
        {/* Reveal Into Spline World */}
        <SplineReveal />

        {/* Philosophy */}
        <section className="mx-auto mt-40 max-w-6xl px-6 md:px-0">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#B9975B]">
            Philosophy
          </p>

          <h1 className="max-w-5xl font-serif text-5xl leading-[0.9] tracking-[-0.06em] md:text-8xl">
            We design digital experiences that make brands impossible to ignore.
          </h1>

          <p className="mt-10 max-w-2xl text-lg leading-8 text-[#D6C7A8]/75">
            Wilmg Studios creates immersive cinematic websites for premium
            transformation-based businesses that rely on emotion, trust,
            beauty, desire, and perceived value.
          </p>
        </section>

        {/* Services */}
        <section
          id="services"
          className="mx-auto mt-40 grid max-w-6xl gap-5 px-6 md:grid-cols-3 md:px-0"
        >
          {[
            "Cinematic Website Design",
            "Landing Pages",
            "Visual Brand Presence",
            "Motion Direction",
            "Conversion Strategy",
            "Ongoing Site Care",
          ].map((service) => (
            <div
              key={service}
              className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/[0.05]"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[#B9975B]">
                Service
              </p>

              <h3 className="mt-8 font-serif text-4xl leading-none tracking-[-0.05em]">
                {service}
              </h3>
            </div>
          ))}
        </section>

        {/* Work */}
        <section
          id="work"
          className="mx-auto mt-40 max-w-6xl px-6 md:px-0"
        >
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#B9975B]">
            Selected Experiments
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "Aesthetica Med Spa Demo",
              "Luxury Auto Detailing Demo",
              "Cosmetic Clinic Concept",
              "Premium Renovation Brand Concept",
            ].map((project) => (
              <article
                key={project}
                className="group relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0B0B]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#b9975b33,transparent_45%)] opacity-70" />

                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1400&auto=format&fit=crop"
                    alt={project}
                    className="h-full w-full object-cover opacity-40 transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="absolute bottom-0 z-10 p-8">
                  <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#B9975B]">
                    Demo Concept
                  </p>

                  <h3 className="max-w-sm font-serif text-5xl leading-none tracking-[-0.05em]">
                    {project}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mx-auto mt-40 max-w-6xl px-6 md:px-0">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#B9975B]">
            Testimonials
          </p>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-xl">
            <p className="max-w-2xl text-2xl leading-relaxed text-[#D6C7A8]/80">
              Client testimonials will appear here as Wilmg Studios completes
              projects.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="mx-auto mt-40 grid max-w-6xl gap-12 px-6 pb-32 md:grid-cols-2 md:px-0"
        >
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#B9975B]">
              Contact
            </p>

            <h2 className="font-serif text-5xl leading-[0.9] tracking-[-0.06em] md:text-7xl">
              Your website should feel as premium as your service.
            </h2>

            <div className="mt-10 grid gap-4 text-[#D6C7A8]">
              <a
                className="flex items-center gap-3"
                href="mailto:hello@wilmgstudios.com"
              >
                <Mail size={18} />
                hello@wilmgstudios.com
              </a>

              <a
                className="flex items-center gap-3"
                href="tel:+10000000000"
              >
                <Phone size={18} />
                +1 (000) 000-0000
              </a>
            </div>
          </div>

          <form
            action="https://formspree.io/f/your-form-id"
            method="POST"
            className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl"
          >
            <input
              className="input"
              name="name"
              placeholder="Name"
              required
            />

            <input
              className="input"
              name="email"
              type="email"
              placeholder="Email"
              required
            />

            <input
              className="input"
              name="business"
              placeholder="Business name"
            />

            <input
              className="input"
              name="industry"
              placeholder="Industry"
            />

            <textarea
              className="input min-h-40"
              name="message"
              placeholder="Message"
            />

            <button className="flex items-center justify-center gap-2 rounded-full bg-[#B9975B] px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:scale-[1.02]">
              Request Your Experience
              <ArrowUpRight size={16} />
            </button>
          </form>
        </section>
      </ScrollExpandMedia>
    </main>
  );
}