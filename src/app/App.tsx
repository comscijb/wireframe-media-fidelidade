import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Star,
  Check,
  ShieldCheck,
  Leaf,
  Zap,
  TrendingDown,
  ArrowRight,
  Menu,
  X,
  Package,
  RotateCcw,
  Award,
  Info,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURAÇÃO DO PRODUTO — edite apenas este bloco para adaptar a qualquer cliente
// ─────────────────────────────────────────────────────────────────────────────

const BRAND = {
  name: "[Nome do Produto]",
  tagline: "[Subtítulo ou categoria do produto]",
  capsuleLabel: "[Qtd. cápsulas] cápsulas",
  phone: "0800 000 0000",
  email: "contato@produto.com.br",
  cnpj: "00.000.000/0001-00",
  anvisaReg: "0.0000.0000",
  certLabel: "[Certificação ou registro]",
  guarantee: {
    days: 60,
    description:
      "Se por qualquer motivo você não estiver satisfeito com os resultados, devolvemos 100% do seu investimento — sem perguntas, sem formulários complicados, sem burocracia. Acreditamos tanto no produto que assumimos todo o risco.",
  },
};

const HERO = {
  headline: "[Título principal da proposta de valor]",
  headlineHighlight: "[palavra-chave]",
  subheadline:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.",
  ctaPrimary: "Começar agora",
  ctaSecondary: "Ver como funciona",
  badgeLabel: "#1 MAIS VENDIDO",
  resultValue: "−0,0 kg",
  resultLabel: "em XX semanas",
};

const STATS = [
  { value: "000.000+", label: "[métrica de clientes]" },
  { value: "0,0 / 5", label: "[avaliação média]" },
  { value: "−0,0 kg", label: "[resultado médio em X sem.]" },
  { value: "00%", label: "[taxa de satisfação]" },
];

const PROBLEM = {
  eyebrow: "O problema",
  headline: "[Headline da seção-problema: qual dor o produto resolve?]",
  body1:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  body2:
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
  painPoints: [
    "[Ponto de dor 1]",
    "[Ponto de dor 2]",
    "[Ponto de dor 3]",
    "[Ponto de dor 4]",
    "[Ponto de dor 5]",
    "[Ponto de dor 6]",
  ],
};

const HOW_IT_WORKS = {
  eyebrow: "Mecanismo de ação",
  headline: "[Como o produto age no organismo / no problema]",
  steps: [
    {
      num: "01",
      title: "[Etapa 1 — ação principal]",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua quis nostrud.",
    },
    {
      num: "02",
      title: "[Etapa 2 — ação secundária]",
      desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor.",
    },
    {
      num: "03",
      title: "[Etapa 3 — resultado final]",
      desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat.",
    },
  ],
};

const INGREDIENTS = {
  eyebrow: "Fórmula transparente",
  headline: "[Ingredientes / componentes com evidência]",
  intro:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nenhum proprietary blend — cada componente com dose exata e respaldo técnico documentado.",
  certNote:
    "Fórmula certificada pelo [Órgão certificador]. Ingredientes rastreáveis com laudo de pureza disponível.",
  items: [
    {
      name: "Componente A",
      dose: "000 mg",
      benefit: "[Benefício principal do Componente A]",
      icon: Leaf,
    },
    {
      name: "Componente B",
      dose: "000 mg",
      benefit: "[Benefício principal do Componente B]",
      icon: Zap,
    },
    {
      name: "Componente C",
      dose: "000 mg",
      benefit: "[Benefício principal do Componente C]",
      icon: TrendingDown,
    },
    {
      name: "Componente D",
      dose: "000 mcg",
      benefit: "[Benefício principal do Componente D]",
      icon: ShieldCheck,
    },
  ],
  tabs: {
    composicao: [
      { ingredient: "Componente A", dose: "000 mg" },
      { ingredient: "Componente B", dose: "000 mg" },
      { ingredient: "Componente C", dose: "000 mg" },
      { ingredient: "Componente D", dose: "000 mcg" },
      { ingredient: "[Excipiente / cápsula]", dose: "[tipo]" },
    ],
    modoDeUso:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    advertencias:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.",
  },
};

const TESTIMONIALS = {
  eyebrow: "Resultados reais",
  headline: "O que nossos clientes dizem",
  disclaimer:
    "* Resultados individuais podem variar. Os depoimentos não substituem acompanhamento profissional.",
  items: [
    {
      name: "[Nome do Cliente 1]",
      age: 0,
      result: "−0 kg",
      weeks: 0,
      quote:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud exercitation ullamco laboris.",
      stars: 5,
    },
    {
      name: "[Nome do Cliente 2]",
      age: 0,
      result: "−0 kg",
      weeks: 0,
      quote:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
      stars: 5,
    },
    {
      name: "[Nome do Cliente 3]",
      age: 0,
      result: "−0 kg",
      weeks: 0,
      quote:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
      stars: 5,
    },
  ],
};

const PRICING = {
  eyebrow: "Escolha seu kit",
  headline: "[Headline de urgência / escassez]",
  subheadline:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.",
  tiers: [
    {
      bottles: 1,
      label: "[Nome do Kit 1]",
      pricePerUnit: 0,
      total: 0,
      savings: null as number | null,
      badge: null as string | null,
      highlight: false,
    },
    {
      bottles: 3,
      label: "[Nome do Kit 2]",
      pricePerUnit: 0,
      total: 0,
      savings: 0 as number | null,
      badge: "MAIS VENDIDO",
      highlight: true,
    },
    {
      bottles: 6,
      label: "[Nome do Kit 3]",
      pricePerUnit: 0,
      total: 0,
      savings: 0 as number | null,
      badge: "MELHOR CUSTO",
      highlight: false,
    },
  ],
  ctaLabel: "Comprar com segurança",
  shippingNote: "Frete grátis",
};

const FAQS = [
  {
    q: "[Pergunta frequente 1 — aprovação, registro ou certificação]",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    q: "[Pergunta frequente 2 — prazo para ver resultados]",
    a: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.",
  },
  {
    q: "[Pergunta frequente 3 — contraindicações ou restrições]",
    a: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores.",
  },
  {
    q: "[Pergunta frequente 4 — política de garantia e reembolso]",
    a: "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est.",
  },
  {
    q: "[Pergunta frequente 5 — logística e entrega]",
    a: "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.",
  },
];

const FOOTER_LINKS = {
  produto: ["[Link 1]", "[Link 2]", "[Link 3]", "[Link 4]"],
  empresa: ["[Link 1]", "[Link 2]", "[Link 3]", "[Link 4]"],
  legal: ["Política de privacidade", "Termos de uso", "Política de entrega"],
};

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function HeuristicTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground border border-dashed border-muted-foreground/40 px-1.5 py-0.5 rounded-sm">
      <Info size={9} />
      {label}
    </span>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-accent text-accent" />
      ))}
    </div>
  );
}

function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="border border-border rounded-sm overflow-hidden">
      {FAQS.map((item, i) => (
        <div key={i} className="border-b border-border last:border-b-0">
          <button
            className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-medium hover:bg-secondary transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span>{item.q}</span>
            {open === i ? (
              <ChevronUp size={16} className="shrink-0 text-muted-foreground" />
            ) : (
              <ChevronDown size={16} className="shrink-0 text-muted-foreground" />
            )}
          </button>
          {open === i && (
            <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed bg-card">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = ["Como funciona", "Ingredientes", "Resultados", "FAQ"];

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-primary rounded-sm flex items-center justify-center">
            <Leaf size={14} className="text-primary-foreground" />
          </div>
          <span
            className="font-semibold tracking-tight text-foreground"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            {BRAND.name}
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {navLinks.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              className="hover:text-foreground transition-colors"
            >
              {l}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <span className="text-xs font-mono text-muted-foreground">{BRAND.phone}</span>
          <a
            href="#pedido"
            className="bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-sm hover:bg-primary/90 transition-colors"
          >
            Comprar agora
          </a>
        </div>

        <button
          className="md:hidden p-2 -mr-2 text-muted-foreground hover:text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-card px-6 py-4 space-y-3 text-sm font-medium">
          {navLinks.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              className="block text-muted-foreground hover:text-foreground py-1"
              onClick={() => setMenuOpen(false)}
            >
              {l}
            </a>
          ))}
          <a
            href="#pedido"
            className="block text-center bg-primary text-primary-foreground py-2 rounded-sm mt-2"
            onClick={() => setMenuOpen(false)}
          >
            Comprar agora
          </a>
        </div>
      )}
    </header>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [activeTab, setActiveTab] = useState<"composicao" | "modo-de-uso" | "advertencias">(
    "composicao"
  );

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "DM Sans, sans-serif" }}
    >
      {/* ── Announcement Bar ──────────────────────────────────────────── */}
      <div className="bg-primary text-primary-foreground text-xs font-medium text-center py-2 px-4">
        [Mensagem de urgência ou benefício rápido — ex: frete grátis + garantia]
        <span className="ml-2 inline-block font-mono">⟶</span>
      </div>

      <NavBar />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <HeuristicTag label="Nielsen #2 – Linguagem do usuário" />
          </div>

          <h1
            className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            {HERO.headline.split(HERO.headlineHighlight)[0]}
            <span className="text-primary"> {HERO.headlineHighlight} </span>
            {HERO.headline.split(HERO.headlineHighlight)[1]}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
            {HERO.subheadline}
          </p>

          <div className="flex items-center gap-5 text-sm">
            <div className="flex items-center gap-1.5">
              <StarRating count={5} />
              <span className="font-medium">0,0</span>
              <span className="text-muted-foreground">(0.000 avaliações)</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="#pedido"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3.5 rounded-sm hover:bg-primary/90 active:scale-[0.98] transition-all"
            >
              {HERO.ctaPrimary}
              <ArrowRight size={16} />
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center gap-2 border border-border text-foreground font-medium px-6 py-3.5 rounded-sm hover:bg-secondary transition-colors"
            >
              {HERO.ctaSecondary}
            </a>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-1">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-primary" />
              [Selo de confiança 1]
            </span>
            <span className="flex items-center gap-1.5">
              <RotateCcw size={13} className="text-primary" />
              {BRAND.guarantee.days} dias de garantia
            </span>
            <span className="flex items-center gap-1.5">
              <Package size={13} className="text-primary" />
              [Benefício logístico]
            </span>
          </div>
        </div>

        {/* Product image placeholder */}
        <div className="relative flex justify-center">
          <div className="relative">
            <div className="w-72 h-80 bg-secondary rounded-sm border border-border flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                  <Leaf size={32} className="text-primary" />
                </div>
                <p className="mt-3 text-sm font-mono text-muted-foreground">
                  [IMAGEM DO PRODUTO]
                </p>
                <p
                  className="text-xl font-bold text-primary mt-1"
                  style={{ fontFamily: "Fraunces, serif" }}
                >
                  {BRAND.name}
                </p>
                <p className="text-xs text-muted-foreground font-mono">
                  {BRAND.capsuleLabel}
                </p>
              </div>
            </div>

            <div className="absolute -top-3 -right-3 bg-accent text-accent-foreground text-[11px] font-bold px-2.5 py-1 rounded-sm shadow-sm">
              {HERO.badgeLabel}
            </div>

            <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-sm p-3 shadow-sm w-44">
              <p className="text-xs text-muted-foreground font-mono">Resultado médio</p>
              <p
                className="text-2xl font-bold text-primary mt-0.5"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                {HERO.resultValue}
              </p>
              <p className="text-[11px] text-muted-foreground">{HERO.resultLabel}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────────────── */}
      <div className="border-y border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="text-3xl font-bold text-primary"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1 font-mono">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── PROBLEM SECTION ──────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-start gap-3 mb-8">
          <HeuristicTag label="Bastien – Significância dos códigos" />
          <HeuristicTag label="Nielsen #6 – Reconhecimento" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">
              {PROBLEM.eyebrow}
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold leading-tight mb-6"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              {PROBLEM.headline}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">{PROBLEM.body1}</p>
            <p className="text-muted-foreground leading-relaxed">{PROBLEM.body2}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {PROBLEM.painPoints.map((pain) => (
              <div
                key={pain}
                className="bg-secondary border border-border rounded-sm p-3 text-sm text-muted-foreground flex items-start gap-2"
              >
                <span className="text-destructive mt-0.5 shrink-0">✕</span>
                {pain}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
      <section id="como-funciona" className="bg-card border-y border-border">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-start gap-3 mb-6">
            <HeuristicTag label="Nielsen #4 – Consistência e padrões" />
          </div>
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">
            {HOW_IT_WORKS.eyebrow}
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold leading-tight mb-10"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            {HOW_IT_WORKS.headline}
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.steps.map((step) => (
              <div key={step.num}>
                <div className="flex items-start gap-4">
                  <span
                    className="text-5xl font-bold text-primary/15 leading-none shrink-0"
                    style={{ fontFamily: "Fraunces, serif" }}
                  >
                    {step.num}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-semibold text-base mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </div>
                <div className="mt-5 h-px bg-border" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INGREDIENTS ──────────────────────────────────────────────── */}
      <section id="ingredientes" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-start gap-3 mb-8">
          <HeuristicTag label="Nielsen #1 – Visibilidade do status" />
          <HeuristicTag label="Bastien – Credibilidade" />
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">
              {INGREDIENTS.eyebrow}
            </p>
            <h2
              className="text-3xl font-bold leading-tight mb-4"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              {INGREDIENTS.headline}
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {INGREDIENTS.intro}
            </p>

            <div className="border border-border rounded-sm overflow-hidden">
              <div className="flex border-b border-border">
                {(["composicao", "modo-de-uso", "advertencias"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
                      activeTab === tab
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {tab === "composicao"
                      ? "Composição"
                      : tab === "modo-de-uso"
                      ? "Modo de uso"
                      : "Advertências"}
                  </button>
                ))}
              </div>

              <div className="p-4 text-sm text-muted-foreground leading-relaxed">
                {activeTab === "composicao" && (
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left pb-2 font-medium text-foreground">
                          Ingrediente
                        </th>
                        <th className="text-right pb-2 font-medium text-foreground">
                          Dose/cápsula
                        </th>
                      </tr>
                    </thead>
                    <tbody className="font-mono">
                      {INGREDIENTS.tabs.composicao.map((row) => (
                        <tr
                          key={row.ingredient}
                          className="border-b border-border/50 last:border-0"
                        >
                          <td className="py-2">{row.ingredient}</td>
                          <td className="text-right py-2">{row.dose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {activeTab === "modo-de-uso" && (
                  <p className="leading-relaxed">{INGREDIENTS.tabs.modoDeUso}</p>
                )}
                {activeTab === "advertencias" && (
                  <p className="leading-relaxed">{INGREDIENTS.tabs.advertencias}</p>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {INGREDIENTS.items.map((ing) => {
              const Icon = ing.icon;
              return (
                <div
                  key={ing.name}
                  className="flex items-start gap-4 bg-card border border-border rounded-sm p-4 hover:border-primary/30 transition-colors"
                >
                  <div className="w-9 h-9 bg-primary/8 border border-primary/20 rounded-sm flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold">{ing.name}</span>
                      <span className="text-[11px] font-mono bg-secondary px-1.5 py-0.5 rounded-sm text-muted-foreground">
                        {ing.dose}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{ing.benefit}</p>
                  </div>
                </div>
              );
            })}

            <div className="flex items-center gap-3 bg-primary/5 border border-primary/15 rounded-sm p-4">
              <Award size={18} className="text-primary shrink-0" />
              <p className="text-xs text-muted-foreground">{INGREDIENTS.certNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────── */}
      <section id="resultados" className="bg-card border-y border-border">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-start gap-3 mb-8">
            <HeuristicTag label="Nielsen #1 – Prova social como status" />
            <HeuristicTag label="Bastien – Compatibilidade" />
          </div>

          <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">
            {TESTIMONIALS.eyebrow}
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold mb-10 leading-tight"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            {TESTIMONIALS.headline}
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.items.map((t) => (
              <div
                key={t.name}
                className="bg-background border border-border rounded-sm p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <StarRating count={t.stars} />
                  <span className="text-[11px] font-mono text-muted-foreground">
                    verificado
                  </span>
                </div>

                <blockquote className="text-sm leading-relaxed text-muted-foreground flex-1">
                  "{t.quote}"
                </blockquote>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{t.age} anos</p>
                  </div>
                  <div className="text-right">
                    <p
                      className="text-xl font-bold text-primary"
                      style={{ fontFamily: "Fraunces, serif" }}
                    >
                      {t.result}
                    </p>
                    <p className="text-[11px] font-mono text-muted-foreground">
                      em {t.weeks} semanas
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-muted-foreground mt-6 font-mono text-center">
            {TESTIMONIALS.disclaimer}
          </p>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────────── */}
      <section id="pedido" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-start gap-3 mb-8">
          <HeuristicTag label="Nielsen #8 – Design minimalista" />
          <HeuristicTag label="Nielsen #5 – Prevenção de erros" />
          <HeuristicTag label="Bastien – Carga de trabalho reduzida" />
        </div>

        <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">
          {PRICING.eyebrow}
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold mb-3 leading-tight"
          style={{ fontFamily: "Fraunces, serif" }}
        >
          {PRICING.headline}
        </h2>
        <p className="text-muted-foreground text-sm mb-10 max-w-md">
          {PRICING.subheadline}
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {PRICING.tiers.map((tier, i) => (
            <button
              key={tier.bottles}
              onClick={() => setSelectedPlan(i)}
              className={`text-left rounded-sm border-2 p-5 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                selectedPlan === i
                  ? "border-primary bg-primary/5"
                  : tier.highlight
                  ? "border-accent/60 bg-card"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  {tier.badge && (
                    <span className="inline-block text-[10px] font-bold font-mono bg-accent text-accent-foreground px-2 py-0.5 rounded-sm mb-2">
                      {tier.badge}
                    </span>
                  )}
                  <p className="font-semibold text-sm">{tier.label}</p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {tier.bottles} {tier.bottles === 1 ? "frasco" : "frascos"}
                  </p>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${
                    selectedPlan === i ? "border-primary bg-primary" : "border-border"
                  }`}
                >
                  {selectedPlan === i && <Check size={10} className="text-white" />}
                </div>
              </div>

              {/* Product illustration placeholder */}
              <div className="flex gap-1.5 mb-4">
                {Array.from({ length: tier.bottles }).map((_, j) => (
                  <div
                    key={j}
                    className="w-8 h-12 bg-secondary border border-border rounded-sm flex items-center justify-center"
                  >
                    <Leaf size={10} className="text-primary" />
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground font-mono mb-0.5">
                  por unidade
                </p>
                <p
                  className="text-2xl font-bold text-foreground"
                  style={{ fontFamily: "Fraunces, serif" }}
                >
                  R$ {tier.pricePerUnit}
                </p>
                <p className="text-xs text-muted-foreground font-mono">
                  Total R$ {tier.total}
                </p>
                {tier.savings && (
                  <p className="text-xs text-primary font-medium mt-1">
                    Economize R$ {tier.savings}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="bg-card border border-border rounded-sm p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-sm">
              Kit selecionado: {PRICING.tiers[selectedPlan].bottles}{" "}
              {PRICING.tiers[selectedPlan].bottles === 1 ? "frasco" : "frascos"} —{" "}
              {PRICING.tiers[selectedPlan].label}
            </p>
            <p className="text-muted-foreground text-xs font-mono mt-0.5">
              Total: R$ {PRICING.tiers[selectedPlan].total} • {PRICING.shippingNote}
            </p>
          </div>
          <button className="w-full md:w-auto bg-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-sm hover:bg-primary/90 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            {PRICING.ctaLabel}
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-xs text-muted-foreground font-mono">
          {[
            { icon: ShieldCheck, label: "Pagamento 100% seguro" },
            { icon: RotateCcw, label: `Garantia ${BRAND.guarantee.days} dias` },
            { icon: Package, label: "[Benefício logístico]" },
            { icon: Award, label: "[Registro/certificação]" },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5">
              <Icon size={13} className="text-primary" />
              {label}
            </span>
          ))}
        </div>
      </section>

      {/* ── GUARANTEE BANNER ─────────────────────────────────────────── */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 border-2 border-primary-foreground/30 rounded-sm flex items-center justify-center shrink-0">
            <RotateCcw size={28} className="text-primary-foreground" />
          </div>
          <div>
            <p
              className="text-xl font-bold mb-1"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Garantia incondicional de {BRAND.guarantee.days} dias
            </p>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              {BRAND.guarantee.description}
            </p>
          </div>
        </div>
      </div>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section id="faq" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-start gap-3 mb-8">
          <HeuristicTag label="Nielsen #10 – Ajuda e documentação" />
          <HeuristicTag label="Nielsen #5 – Prevenção de erros" />
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">
              Perguntas frequentes
            </p>
            <h2
              className="text-3xl font-bold leading-tight mb-4"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Ainda tem dúvidas?
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 border border-border text-sm font-medium px-4 py-2.5 rounded-sm hover:bg-secondary transition-colors"
            >
              Falar com suporte
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="md:col-span-2">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────── */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
                  <Leaf size={12} className="text-primary-foreground" />
                </div>
                <span
                  className="font-semibold text-sm"
                  style={{ fontFamily: "Fraunces, serif" }}
                >
                  {BRAND.name}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {BRAND.tagline}
              </p>
            </div>

            {(
              [
                { title: "Produto", links: FOOTER_LINKS.produto },
                { title: "Empresa", links: FOOTER_LINKS.empresa },
                { title: "Legal", links: FOOTER_LINKS.legal },
              ] as const
            ).map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-3 font-mono">
                  {col.title}
                </p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-muted-foreground font-mono">
            <p>
              © 2024 {BRAND.name}. CNPJ {BRAND.cnpj}. Todos os direitos reservados.
            </p>
            <p className="text-center">
              {BRAND.certLabel} · Este produto não é um medicamento e não substitui
              tratamento profissional.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
