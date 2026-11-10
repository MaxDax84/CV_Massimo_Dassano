"use client";

import { motion } from "framer-motion";
import { useLabLang } from "@/contexts/lab-lang-context";

const t = {
  it: {
    eyebrow: "Portfolio",
    title: "Progetti selezionati",
    projects: [
      {
        title: "Cartolina Lenta",
        category: "Cartoline digitali",
        tag: "Da zero",
        description:
          "Web app che reinterpreta la cartolina: la scrivi solo quando sei davvero in una delle 317 città supportate, e chi la riceve aspetta i giorni di un viaggio postale reale prima di poterla leggere.",
        link: "https://www.cartolinalenta.it",
        logo: "/lab/logos/cartolinalenta.png",
      },
      {
        title: "Marcella Marcone",
        category: "Psicoterapeuta",
        tag: "Restyling",
        description:
          "Restyling completo per uno studio di psicoterapia. Design pulito e rassicurante, navigazione semplificata per mettere a proprio agio chi cerca supporto.",
        link: "https://www.marcellamarcone.it",
        logo: "/lab/logos/marcellamarcone.png",
      },
      {
        title: "Gelateria Icone",
        category: "Gelateria artigianale",
        tag: "Da zero",
        description:
          'Sito creato da zero per una gelateria artigianale. Palette vivace, menu prodotti in evidenza, ottimizzato mobile per chi cerca "gelateria vicino a me" dal telefono.',
        link: "https://gelateriaiconebydaniela.it/",
        logo: "/lab/logos/gelateriaicone.png",
      },
      {
        title: "Invito digitale",
        category: "Festa di compleanno",
        tag: "Demo",
        description:
          "Invito digitale per il primo compleanno di un bambino. Tema dinosauri, banda interattiva e conferma presenza. Esempio di prodotto personalizzabile.",
        link: "/lab/compleanno",
        logo: null,
      },
      {
        title: "Alessandro Marcello",
        category: "Personal Branding Executive",
        tag: "Executive",
        description:
          "Sito personale da zero per un business leader internazionale. Formato CV digitale elegante, taglio executive, pensato per LinkedIn e networking professionale.",
        link: "https://www.alessandromarcello.it",
        logo: "/lab/logos/alessandromarcello.png",
      },
      {
        title: "Dassano.it",
        category: "Band musicale",
        tag: "Immersivo",
        description:
          "Sito per band musicale. Focus su immagini, date concerti e ascolto diretto dei brani. Esperienza immersiva, nessun elemento superfluo.",
        link: "https://www.dassano.it",
        logo: "/lab/logos/dassano.svg",
      },
      {
        title: "Olistic Studio",
        category: "Riflessologia e Massoterapia",
        tag: "Restyling",
        description:
          "Restyling completo per uno studio di riflessologia e massoterapia a Milano. Design elegante ispirato alla natura, percorsi di trattamento organizzati per obiettivo, caroselli automatici e SEO tecnico ottimizzato per la ricerca locale.",
        link: "https://www.olisticstudio.com",
        logo: "/lab/logos/olisticstudio.png",
      },
      {
        title: "Simplif-AI",
        category: "Applicazioni Tech",
        tag: "SaaS",
        description:
          "Piattaforma SaaS che spiega concetti complessi adattando profondità e lunghezza alle preferenze dell'utente, su tre livelli di semplicità. Sito creato da zero, multilingua, con sistema di crediti e modalità chiara/scura.",
        link: "https://www.simplif-ai.it",
        logo: "/lab/logos/simplifai.png",
      },
      {
        title: "Evviva Inviti",
        category: "Inviti digitali",
        tag: "Piattaforma",
        description:
          "Piattaforma per creare inviti online gratuiti per battesimi, comunioni, cresime, lauree, pensionamenti e compleanni. Si personalizza in pochi minuti, si condivide con un link e raccoglie le conferme di presenza.",
        link: "https://www.evvivainviti.com",
        logo: "/lab/logos/evviva.png",
      },
      {
        title: "Maternità360",
        category: "Sostegno alla maternità",
        tag: "Team",
        description:
          "Sito vetrina per un team multidisciplinare che accompagna la maternità: ostetriche, psicologhe, nutrizionista, riflessologo e altre professioniste. Schede individuali per ogni specialista, bilingue, con SEO tecnico per la ricerca locale.",
        link: "https://www.maternita360.it",
        logo: "/lab/logos/maternita360.png",
      },
      {
        title: "You Are Mighty",
        category: "Pagina con musica",
        tag: "Esperimento",
        description:
          "Una dichiarazione epica di grandezza personale, accompagnata dalla musica. Pagina a schermo intero pensata per essere dedicata a chiunque, con il nome scelto da chi la apre.",
        link: "https://youaremighty.vercel.app",
        logo: null,
      },
      {
        title: "The Philip Touch",
        category: "Frasi taglienti",
        tag: "Gioco",
        description:
          "Web app bilingue per dire quello che pensi con stile: insulti raffinati, sfoghi trasformati in frasi presentabili, scuse aziendali iper-formali e mail passivo-aggressive per 13 situazioni, dai clienti che non pagano alle riunioni inutili.",
        link: "https://the-philip-touch.vercel.app",
        logo: null,
      },
    ],
    marquee: [
      "Cartoline digitali",
      "Invito digitale",
      "Psicoterapia",
      "Gelateria artigianale",
      "Personal branding executive",
      "Band musicale",
      "Riflessologia e massoterapia",
      "SaaS EdTech",
      "Inviti online",
      "Sostegno alla maternità",
      "Pagina con musica",
      "Frasi taglienti",
    ],
  },
  en: {
    eyebrow: "Portfolio",
    title: "Selected projects",
    projects: [
      {
        title: "Cartolina Lenta",
        category: "Digital postcards",
        tag: "From scratch",
        description:
          "A web app that reinvents the postcard: you can only write one while you are actually in one of the 317 supported cities, and the recipient waits the days of a real postal journey before reading it.",
        link: "https://www.cartolinalenta.it",
        logo: "/lab/logos/cartolinalenta.png",
      },
      {
        title: "Marcella Marcone",
        category: "Psychotherapist",
        tag: "Restyling",
        description:
          "Full restyling for a psychotherapy practice. Clean, reassuring design with simplified navigation to make visitors seeking support feel at ease.",
        link: "https://www.marcellamarcone.it",
        logo: "/lab/logos/marcellamarcone.png",
      },
      {
        title: "Gelateria Icone",
        category: "Artisan ice cream shop",
        tag: "From scratch",
        description:
          'Built from scratch for an artisan gelateria. Vibrant palette, featured product menu, mobile-optimised for customers searching "ice cream near me" on their phone.',
        link: "https://gelateriaiconebydaniela.it/",
        logo: "/lab/logos/gelateriaicone.png",
      },
      {
        title: "Digital invitation",
        category: "Birthday party",
        tag: "Demo",
        description:
          "Digital birthday invitation for a child's first birthday. Dinosaur theme, interactive band and RSVP. Example of a fully customisable product.",
        link: "/lab/compleanno",
        logo: null,
      },
      {
        title: "Alessandro Marcello",
        category: "Executive Personal Branding",
        tag: "Executive",
        description:
          "Personal site built from scratch for an international business leader. Elegant digital CV format with an executive look, designed for LinkedIn and professional networking.",
        link: "https://www.alessandromarcello.it",
        logo: "/lab/logos/alessandromarcello.png",
      },
      {
        title: "Dassano.it",
        category: "Music band",
        tag: "Immersive",
        description:
          "Website for a music band. Focus on imagery, concert dates and direct song playback. Immersive experience, no unnecessary elements.",
        link: "https://www.dassano.it",
        logo: "/lab/logos/dassano.svg",
      },
      {
        title: "Olistic Studio",
        category: "Reflexology & Massage Therapy",
        tag: "Restyling",
        description:
          "Full restyling for a reflexology and massage therapy studio in Milan. Nature-inspired elegant design, treatment paths organized by goal, automatic carousels and technical SEO optimized for local search.",
        link: "https://www.olisticstudio.com",
        logo: "/lab/logos/olisticstudio.png",
      },
      {
        title: "Simplif-AI",
        category: "Tech Applications",
        tag: "SaaS",
        description:
          "SaaS platform that explains complex concepts by adapting depth and length to the user's preference, across three levels of simplicity. Built from scratch, multilingual, with a credit system and light/dark mode.",
        link: "https://www.simplif-ai.it",
        logo: "/lab/logos/simplifai.png",
      },
      {
        title: "Evviva Inviti",
        category: "Digital invitations",
        tag: "Platform",
        description:
          "Platform to create free online invitations for baptisms, communions, confirmations, graduations, retirements and birthdays. Customised in minutes, shared with a link, with RSVP tracking built in.",
        link: "https://www.evvivainviti.com",
        logo: "/lab/logos/evviva.png",
      },
      {
        title: "Maternità360",
        category: "Maternity support",
        tag: "Team",
        description:
          "Showcase site for a multidisciplinary team supporting maternity: midwives, psychologists, a nutritionist, a reflexologist and other professionals. Individual profile pages for each specialist, bilingual, with technical SEO for local search.",
        link: "https://www.maternita360.it",
        logo: "/lab/logos/maternita360.png",
      },
      {
        title: "You Are Mighty",
        category: "Page with music",
        tag: "Experiment",
        description:
          "An epic declaration of personal greatness, set to music. A full-screen page meant to be dedicated to anyone, with the name chosen by whoever opens it.",
        link: "https://youaremighty.vercel.app",
        logo: null,
      },
      {
        title: "The Philip Touch",
        category: "Sharp wit",
        tag: "Game",
        description:
          "Bilingual web app to say what you think, with style: refined insults, rants turned into presentable sentences, ultra-formal corporate excuses and passive-aggressive emails for 13 situations, from clients who don't pay to pointless meetings.",
        link: "https://the-philip-touch.vercel.app",
        logo: null,
      },
    ],
    marquee: [
      "Digital postcards",
      "Digital invitation",
      "Psychotherapy",
      "Artisan ice cream",
      "Executive personal branding",
      "Music band",
      "Reflexology & massage",
      "SaaS EdTech",
      "Online invitations",
      "Maternity support",
      "Page with music",
      "Sharp wit",
    ],
  },
} as const;

export default function Projects() {
  const { lang } = useLabLang();
  const ht = t[lang];

  return (
    <section className="relative z-[1] py-24">
      <div className="px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[#E8622A] text-[10px] tracking-[0.35em] uppercase font-inter">
            {ht.eyebrow}
          </span>
          <h2 className="font-sora font-bold text-3xl md:text-5xl text-[#F2F0EB] mt-4 leading-tight">
            {ht.title}
          </h2>
        </motion.div>

        {/* Row 1 — 2 larger cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {ht.projects.slice(0, 2).map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={i * 0.08} />
          ))}
        </div>

        {/* Row 2+ — remaining smaller cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ht.projects.slice(2).map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={(i + 2) * 0.08} />
          ))}
        </div>
      </div>

      {/* ── Infinite marquee strip ── */}
      <div className="mt-16 border-t border-white/[0.05] overflow-hidden select-none group">
        <div
          className="flex w-max py-5 group-hover:[animation-play-state:paused]"
          style={{ animation: "marquee 28s linear infinite" }}
        >
          {[...ht.marquee, ...ht.marquee].map((item, i) => (
            <span key={i} className="inline-flex items-center">
              <span className="text-[#F2F0EB]/65 text-sm font-inter tracking-[0.06em] whitespace-nowrap px-8">
                {item}
              </span>
              <span className="text-[#E8622A]/35 text-[9px]">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

interface Project {
  title: string;
  category: string;
  tag: string;
  description: string;
  link: string;
  logo: string | null;
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const isInternal = project.link.startsWith("/");

  return (
    <motion.a
      href={project.link}
      target={isInternal ? undefined : "_blank"}
      rel={isInternal ? undefined : "noopener noreferrer"}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group block p-7 md:p-8 rounded-2xl border border-white/[0.07] bg-white/[0.025]
        backdrop-blur-md cursor-pointer
        transition-[border-color,background-color,box-shadow] duration-300
        hover:border-[#E8622A]/35 hover:bg-white/[0.04]
        hover:shadow-[0_0_40px_rgba(232,98,42,0.14)]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8622A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090E1B]"
    >

      <div className="flex items-start justify-between mb-5">
        <span className="text-[#E8622A] text-[9px] tracking-[0.35em] uppercase font-inter font-medium">
          {project.tag}
        </span>
        <svg
          className="w-4 h-4 text-white/20 group-hover:text-[#E8622A]/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </div>

      <div className="flex items-center gap-3 mb-1">
        {project.logo && (
          <img
            src={project.logo}
            alt={`Logo ${project.title}`}
            width={36}
            height={36}
            loading="lazy"
            decoding="async"
            className="w-9 h-9 rounded-lg object-cover border border-white/10 bg-white/5 shrink-0"
          />
        )}
        <h3 className="font-sora font-semibold text-xl text-[#F2F0EB] transition-colors group-hover:text-white">
          {project.category}
        </h3>
      </div>
      <p className="text-[#E8622A]/80 text-[11px] tracking-widest uppercase font-inter mb-5">
        {project.title}
      </p>
      <p className="text-[#F2F0EB]/75 text-sm leading-relaxed">
        {project.description}
      </p>
    </motion.a>
  );
}
