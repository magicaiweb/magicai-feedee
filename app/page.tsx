const destinations = [
  {
    label: "Discount sale",
    detail: "Surplus meals and grocery baskets sold through Mada and STC Pay before expiry.",
    metric: "18m pickup SLA",
  },
  {
    label: "Charity donation",
    detail: "Verified NGOs receive routed inventory with QR handoff and tamper-evident receipts.",
    metric: "Nafath verified",
  },
  {
    label: "Agricultural compost",
    detail: "Non-edible surplus moves to composting partners with audit-ready diversion reports.",
    metric: "Zero waste route",
  },
];

const features = [
  "Real-time surplus listings with photo, quantity, and expiry windows",
  "Live geo-tracking, pickup routing, and branch-level dispatch",
  "QR scan-to-confirm handoff with tamper-evident receipts",
  "AI expiry intelligence for pricing, donation priority, and safe windows",
  "SFDA-aligned compliance trail and KSA data residency architecture",
  "Impact and CSR dashboard for providers, NGOs, and institutional stakeholders",
];

const phases = [
  ["01", "Discovery & Design", "Weeks 1-6", "Product maps, compliance model, bilingual UX, pilot scope"],
  ["02", "Core Development", "Weeks 7-18", "Provider app, collector app, admin, payments, verification"],
  ["03", "Riyadh Pilot", "Weeks 19-24", "Testing, SFDA review path, NGO onboarding, route operations"],
  ["04", "KSA Rollout", "Weeks 25-32", "5-city expansion, CSR dashboards, partner playbooks"],
];

const arabicHighlights = [
  "تطبيقان للجهات المزودة والمستلمين",
  "قوائم فائض مباشرة مع نافذة صلاحية",
  "تأكيد الاستلام عبر رمز QR",
  "لوحة أثر للمسؤولية الاجتماعية",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4EFE2] text-[#0C2519]">
      <section className="relative overflow-hidden bg-[#0C2519] text-[#F4EFE2]">
        <div className="absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[linear-gradient(135deg,rgba(220,163,59,0.38),transparent_42%),radial-gradient(circle_at_80%_20%,rgba(143,207,169,0.38),transparent_30%)]" />
        </div>
        <div className="relative mx-auto grid min-h-screen max-w-7xl gap-12 px-5 py-6 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10">
          <div className="flex flex-col justify-between gap-12">
            <nav className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#DCA33B] text-lg font-black text-[#0C2519]">
                  F
                </span>
                <div>
                  <p className="font-serif text-2xl font-semibold">Feedee</p>
                  <p className="text-xs uppercase text-[#8FCFA9]">Saudi surplus food network</p>
                </div>
              </div>
              <a
                href="#roadmap"
                className="rounded-full border border-[#8FCFA9]/50 px-4 py-2 text-sm font-semibold text-[#F4EFE2]"
              >
                32-week launch
              </a>
            </nav>

            <div className="max-w-3xl pb-8 lg:pb-16">
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-[#DCA33B]">
                KSA food rescue marketplace
              </p>
              <h1 className="font-serif text-5xl font-semibold leading-[0.96] sm:text-7xl lg:text-8xl">
                Feed every route before food becomes waste.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#d7e5d7] sm:text-xl">
                Mobile-first platform connecting restaurants, supermarkets, caterers,
                households, NGOs, food savers, and composting partners through trusted
                surplus listings, verified pickups, and impact reporting.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#flows"
                  className="rounded-full bg-[#DCA33B] px-6 py-3 text-center text-sm font-black uppercase text-[#0C2519]"
                >
                  Explore flows
                </a>
                <a
                  href="#platform"
                  className="rounded-full border border-[#8FCFA9]/60 px-6 py-3 text-center text-sm font-bold uppercase text-[#F4EFE2]"
                >
                  Platform scope
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center pb-12 lg:pb-0">
            <div className="grid w-full max-w-xl gap-5 sm:grid-cols-[0.82fr_1fr]">
              <div className="rounded-[2rem] border border-[#8FCFA9]/30 bg-[#163D29]/90 p-4 shadow-2xl">
                <div className="rounded-[1.5rem] bg-[#F4EFE2] p-4 text-[#0C2519]">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-sm font-black">Provider</span>
                    <span className="rounded-full bg-[#8FCFA9] px-3 py-1 text-xs font-bold">
                      Live
                    </span>
                  </div>
                  <div className="rounded-2xl bg-[#DCA33B] p-4">
                    <p className="text-xs font-bold uppercase">Today surplus</p>
                    <p className="mt-3 font-serif text-4xl font-semibold">42</p>
                    <p className="text-sm">meals ready before 8:30 PM</p>
                  </div>
                  <div className="mt-4 space-y-3">
                    {["Chicken mandi trays", "Bakery mixed box", "Fresh produce crate"].map((item) => (
                      <div key={item} className="rounded-2xl border border-[#d9d0bd] p-3">
                        <p className="font-bold">{item}</p>
                        <p className="text-xs text-[#526554]">Photo + expiry + quantity set</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-[2rem] border border-[#8FCFA9]/30 bg-[#1E4A34]/95 p-5 shadow-2xl">
                  <p className="text-sm font-bold uppercase text-[#8FCFA9]">Collector route</p>
                  <div className="mt-5 rounded-3xl bg-[#0C2519] p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-serif text-3xl font-semibold">Etaam pickup</p>
                        <p className="mt-2 text-sm text-[#c7dbc8]">QR receipt pending</p>
                      </div>
                      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#DCA33B] text-sm font-black text-[#0C2519]">
                        QR
                      </span>
                    </div>
                    <div className="mt-6 h-2 rounded-full bg-[#234d36]">
                      <div className="h-2 w-2/3 rounded-full bg-[#8FCFA9]" />
                    </div>
                  </div>
                </div>
                <div dir="rtl" className="rounded-[2rem] bg-[#F4EFE2] p-5 text-[#0C2519] shadow-2xl">
                  <p className="font-arabic text-2xl font-bold">منصة ثنائية اللغة</p>
                  <p className="mt-2 font-arabic text-sm leading-7 text-[#526554]">
                    تجربة عربية كاملة من التسجيل إلى تأكيد التسليم وتقارير الأثر.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="flows" className="px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#1E4A34]">Three destinations</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">
              One listing, routed to the highest-value safe outcome.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {destinations.map((item) => (
              <article key={item.label} className="rounded-[1.5rem] border border-[#d8cfbc] bg-white/70 p-6">
                <p className="text-sm font-black uppercase text-[#DCA33B]">{item.metric}</p>
                <h3 className="mt-5 font-serif text-3xl font-semibold">{item.label}</h3>
                <p className="mt-4 leading-7 text-[#526554]">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" className="bg-[#163D29] px-5 py-16 text-[#F4EFE2] sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#DCA33B]">Platform scope</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">
              Provider app, collector app, and control tower behind it.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#d7e5d7]">
              Built for KSA stakeholders: food businesses, households, NGOs,
              discount buyers, composting partners, government bodies, and CSR teams.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="rounded-3xl border border-[#8FCFA9]/25 bg-[#0C2519]/50 p-5">
                <span className="mb-4 block h-2 w-12 rounded-full bg-[#DCA33B]" />
                <p className="font-semibold leading-7">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] bg-[#0C2519] p-6 text-[#F4EFE2] sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#8FCFA9]">Admin dashboard</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold">Impact, audit, and operations in one view.</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["SAR 214k", "discount value saved"],
                ["31.8t", "food diverted"],
                ["96%", "QR verified handoffs"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl bg-[#1E4A34] p-5">
                  <p className="font-serif text-3xl font-semibold text-[#DCA33B]">{value}</p>
                  <p className="mt-2 text-sm text-[#d7e5d7]">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-3xl border border-[#8FCFA9]/25 p-5">
              <div className="flex flex-wrap gap-2">
                {["SFDA trail", "MEWA reporting", "SAGO visibility", "MCIT data posture", "CSR exports"].map((tag) => (
                  <span key={tag} className="rounded-full bg-[#F4EFE2]/10 px-3 py-2 text-xs font-bold">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div dir="rtl" className="rounded-[2rem] border border-[#d8cfbc] bg-white/75 p-6 sm:p-8">
            <p className="font-arabic text-sm font-black text-[#DCA33B]">واجهة عربية كاملة</p>
            <h2 className="mt-4 font-arabic text-4xl font-bold leading-tight">
              مصممة للسوق السعودي من البداية.
            </h2>
            <div className="mt-8 space-y-3">
              {arabicHighlights.map((item) => (
                <p key={item} className="rounded-2xl bg-[#F4EFE2] p-4 font-arabic text-lg font-bold">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="bg-[#1E4A34] px-5 py-16 text-[#F4EFE2] sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-[#DCA33B]">Launch plan</p>
              <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">32 weeks to 5-city rollout.</h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-[#d7e5d7]">
              Week 1 anchors at kickoff, with a target launch about eight months out.
            </p>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-4">
            {phases.map(([number, title, weeks, detail]) => (
              <article key={number} className="rounded-3xl bg-[#0C2519]/55 p-5">
                <p className="font-serif text-4xl font-semibold text-[#DCA33B]">{number}</p>
                <h3 className="mt-5 text-xl font-black">{title}</h3>
                <p className="mt-2 text-sm font-bold text-[#8FCFA9]">{weeks}</p>
                <p className="mt-4 leading-7 text-[#d7e5d7]">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
