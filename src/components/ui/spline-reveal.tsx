import { ArrowUpRight } from "lucide-react";
import { SplineScene } from "./spline";

export default function SplineReveal() {
  return (
    <section className="relative min-h-screen overflow-hidden rounded-[2rem] border border-white/10 bg-black/80">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(185,151,91,0.22),transparent_35%)]" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col justify-center p-8 md:p-14">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#B9975B]">
            Wilmg Studios
          </p>

          <h2 className="font-serif text-6xl leading-[0.85] tracking-[-0.07em] md:text-8xl">
            Interactive digital presence.
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-[#D6C7A8]/75">
            This is the direction: the website opens into a cinematic world, not another basic agency page.
          </p>

          <a
            href="#contact"
            className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-[#B9975B] px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black"
          >
            Start a Project <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="relative min-h-[520px]">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}