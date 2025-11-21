import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-blue-600 grid place-items-center">
              <span className="text-white font-bold">AQ</span>
            </div>
            <span className="font-semibold tracking-tight">AquaFlow Pro</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#features" className="hover:text-blue-700">Features</a>
            <a href="#specs" className="hover:text-blue-700">Specs</a>
            <a href="#reviews" className="hover:text-blue-700">Reviews</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
          </nav>
          <Link
            href="#contact"
            className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-white font-medium shadow-sm hover:bg-blue-700"
          >
            Get Quote
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-semibold text-blue-700 tracking-wider uppercase">
              New Release
            </p>
            <h1 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              AquaFlow Pro 3000
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              A premium, energy-efficient, and ultra-quiet water pump engineered for
              homes, farms, and businesses. Built with corrosion-resistant materials and
              smart protection for round-the-clock reliability.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#features"
                className="inline-flex items-center rounded-lg bg-blue-600 px-5 py-3 text-white font-medium shadow hover:bg-blue-700"
              >
                Explore Features
              </a>
              <a
                href="#specs"
                className="inline-flex items-center rounded-lg border border-blue-200 bg-white px-5 py-3 text-blue-700 font-medium hover:bg-blue-50"
              >
                View Specifications
              </a>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                2-year warranty
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                IP68 waterproof
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                Energy Star rated
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-blue-100 blur-2xl" />
            <Image
              src="https://images.unsplash.com/photo-1627719189771-96c61231b0a1?q=80&w=1200&auto=format&fit=crop"
              alt="AquaFlow Pro 3000 water pump"
              width={1200}
              height={900}
              priority
              className="rounded-2xl shadow-xl ring-1 ring-black/5"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Engineered for performance. Designed for silence.
          </h2>
          <p className="mt-2 text-gray-600">
            Practical innovations that make AquaFlow Pro 3000 a dependable choice.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Ultra-quiet operation",
                desc: "Floating impeller design reduces vibration for whisper-level noise.",
              },
              {
                title: "Smart dry-run protection",
                desc: "Automatically pauses when water is low to prevent damage.",
              },
              {
                title: "High flow rate",
                desc: "Up to 3000 L/h at 5m head for versatile applications.",
              },
              {
                title: "Corrosion-resistant build",
                desc: "Marine-grade stainless steel and sealed electronics.",
              },
              {
                title: "Energy efficient",
                desc: "Brushless DC motor reduces power consumption by up to 35%.",
              },
              {
                title: "Quick-connect fittings",
                desc: "Tool-free installation and easy maintenance access.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-gray-100 bg-gradient-to-b from-white to-gray-50 p-6 shadow-sm"
              >
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Specifications</h2>
          <div className="mt-6 overflow-hidden rounded-xl border border-gray-100">
            <table className="min-w-full divide-y divide-gray-100">
              <tbody className="divide-y divide-gray-100">
                {[
                  ["Model", "AquaFlow Pro 3000"],
                  ["Flow Rate", "Up to 3000 L/h (0.8 L/s)"],
                  ["Max Head", "5 meters"],
                  ["Motor", "Brushless DC, 24V"],
                  ["Power Consumption", "60W (typical)"],
                  ["Ingress Protection", "IP68 (submersible)"],
                  ["Material", "Stainless steel 316, ABS housing"],
                  ["Noise Level", "< 30 dB at 1m"],
                  ["Operating Temp.", "0°C to 50°C"],
                  ["Inlet/Outlet", "G1/2 quick-connect"],
                ].map(([k, v]) => (
                  <tr key={k} className="bg-white">
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-700">
                      {k}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">What customers say</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  "We replaced two older pumps with the AquaFlow Pro and saw immediate energy savings.",
                name: "Green Valley Farms",
              },
              {
                quote:
                  "It’s unbelievably quiet. We barely notice it’s running but the pressure is fantastic.",
                name: "Lydia R., Homeowner",
              },
              {
                quote:
                  "Installation was straightforward. The dry-run protection already saved us once.",
                name: "Bluewater Aquatics",
              },
            ].map((t) => (
              <figure
                key={t.name}
                className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm"
              >
                <blockquote className="text-gray-700">“{t.quote}”</blockquote>
                <figcaption className="mt-3 text-sm font-medium text-blue-700">
                  {t.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="relative isolate overflow-hidden bg-blue-700"
      >
        <div className="absolute inset-0 -z-10 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1475694867812-f82b8696d610?q=80&w=1600&auto=format&fit=crop"
            alt=""
            width={1600}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mx-auto max-w-7xl px-6 py-16 text-white">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Ready to move more water with less power?
          </h2>
          <p className="mt-2 max-w-2xl text-blue-100">
            Get a tailored quote and availability from our sales team in 24 hours.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="mailto:sales@aquaflow.example?subject=AquaFlow%20Pro%203000%20Quote"
              className="inline-flex items-center rounded-lg bg-white px-5 py-3 text-blue-700 font-semibold shadow hover:bg-blue-50"
            >
              Email Sales
            </a>
            <a
              href="tel:+1234567890"
              className="inline-flex items-center rounded-lg border border-white/30 px-5 py-3 text-white font-semibold hover:bg-white/10"
            >
              Call +1 (234) 567-890
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} AquaFlow Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-blue-700">Privacy</a>
            <a href="#" className="hover:text-blue-700">Terms</a>
            <a href="#" className="hover:text-blue-700">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
