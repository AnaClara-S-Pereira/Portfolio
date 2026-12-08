"use client";
import React, { useState, useRef, useEffect } from "react";
import { ArrowUp, ArrowRight, Check, Copy, Plus, Download, Mail, Menu, X, Monitor, Palette, Database, GraduationCap, Code } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TbWorldCode } from "react-icons/tb";
import Image from "next/image";
import CardProjeto from "./components/CardProjeto";
import { motion, useInView, useScroll, useSpring, AnimatePresence } from "framer-motion";
import Typewriter from "typewriter-effect";

const linksNav = [
  { id: "home", nome: "Início" },
  { id: "tecnologias", nome: "Tecnologias" },
  { id: "sobre", nome: "Sobre" },
  { id: "portfolios", nome: "Projetos" },
];

const servicos = [
  {
    icone: Monitor,
    titulo: "Front-end",
    texto: "Interfaces responsivas e rápidas com React, Next.js, TypeScript e Tailwind CSS.",
    itens: ["Componentes reutilizáveis", "Mobile-first e responsivo", "Animações com Framer Motion"],
  },
  {
    icone: Palette,
    titulo: "UI/UX Design",
    texto: "Layouts pensados para quem usa: claros, bonitos e fáceis de navegar.",
    itens: ["Hierarquia visual clara", "Identidade e consistência", "Acessibilidade no dia a dia"],
  },
  {
    icone: Database,
    titulo: "Back-end & Dados",
    texto: "APIs e bancos de dados com Node.js, PHP e MySQL para dar vida às telas.",
    itens: ["APIs e integrações", "Modelagem em MySQL", "Supabase e IA (Mistral)"],
  },
];

const trajetoria = [
  {
    icone: Code,
    titulo: "Etec - Desenvolvimento de Sistemas AMS",
    texto: "Primeiro contato com programação e a base de lógica que uso até hoje.",
  },
  {
    icone: GraduationCap,
    titulo: "Fatec - Análise e Desenvolvimento de Sistemas",
    texto: "Graduação em andamento, com foco em React.js, Next.js e TypeScript.",
  },
  {
    icone: TbWorldCode,
    titulo: "Projetos com propósito",
    texto: "BugCost, Pluvite e outros projetos que transformam problemas reais em produto.",
  },
];

const tecnologias = [
  { nome: "HTML5", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { nome: "CSS3", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { nome: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { nome: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { nome: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { nome: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { nome: "Tailwind CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { nome: "Bootstrap", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
  { nome: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { nome: "PHP", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
  { nome: "MySQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
];

function FotoPerfil({ tamanho, sizes, prioridade = false }: { tamanho: string; sizes: string; prioridade?: boolean }) {
  return (
    <div className="group/foto relative w-full h-full">
      {/* anéis concêntricos, como um alvo */}
      <div className="absolute -inset-2.5 border border-[#692CB6]/50 rounded-full transition-transform duration-500 group-hover/foto:scale-[1.04]" />
      <div className="absolute -inset-[18px] sm:-inset-5 border border-[#692CB6]/30 rounded-full transition-transform duration-700 group-hover/foto:scale-[1.08]" />
      <div className="absolute -inset-[26px] sm:-inset-[30px] border border-[#692CB6]/15 rounded-full transition-transform duration-1000 group-hover/foto:scale-[1.12]" />
      <div className={`relative overflow-hidden rounded-full border-[5px] md:border-[6px] border-[#18181c] shadow-[0_0_40px_rgba(105,44,182,0.35)] group ${tamanho}`}>
        <Image
          src="/profile.jpeg"
          alt="Ana Clara"
          fill
          priority={prioridade}
          quality={95}
          sizes={sizes}
          className="cursor-pointer -mt-2 group-hover:scale-105 transition-all duration-700 object-cover saturate-110 contrast-105"
        />
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [menuAberto, setMenuAberto] = useState(false);
  const fecharMenu = () => setMenuAberto(false);
  const codigoRef = useRef<HTMLDivElement>(null);
  const codigoVisivel = useInView(codigoRef, { once: true, amount: 0.3 });
  const [rolou, setRolou] = useState(false);
  const [secaoAtiva, setSecaoAtiva] = useState("home");
  const [copiado, setCopiado] = useState(false);
  const [servicoAberto, setServicoAberto] = useState<number | null>(0);
  const { scrollYProgress } = useScroll();
  const progresso = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 20);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => e.isIntersecting && setSecaoAtiva(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["home", "tecnologias", "sobre", "portfolios", "contato"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", aoRolar);
      observer.disconnect();
    };
  }, []);

  // Luz roxa que segue o mouse e acende as letras de SANTOS
  const aoMoverHero = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--mx", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY}px`);
  };
  const aoSairHero = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--mx", "-999px");
    e.currentTarget.style.setProperty("--my", "-999px");
  };

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText("pereira.anaclara1303@gmail.com");
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      window.location.href = "mailto:pereira.anaclara1303@gmail.com";
    }
  };

  return (
    <div className="bg-[#0a0a0d] min-h-screen text-zinc-200 font-sans selection:bg-[#692CB6]/40 selection:text-white overflow-x-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[300px] md:h-[500px] bg-[#692CB6]/15 blur-[120px] md:blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute top-[35%] -left-40 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-purple-900/15 blur-[120px] md:blur-[180px] pointer-events-none rounded-full" />
      <div className="absolute top-[70%] -right-40 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#692CB6]/15 blur-[120px] md:blur-[180px] pointer-events-none rounded-full" />

      {/* BARRA DE PROGRESSO: a única linha roxa do site, no topo da tela */}
      <motion.div
        style={{ scaleX: progresso }}
        className="fixed top-0 left-0 z-[60] h-[2px] w-full origin-left bg-[#8B5CF6]"
        aria-hidden="true"
      />

      {/* NAVBAR SUSPENSA */}
      <nav aria-label="Navegação principal" className="fixed top-3 md:top-5 inset-x-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto w-full max-w-5xl border backdrop-blur-xl transition-all duration-300 ${
            menuAberto ? "rounded-3xl" : "rounded-full"
          } ${
            rolou
              ? "bg-[#0a0a0d]/70 border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
              : "bg-white/[0.03] border-white/[0.08]"
          }`}
        >
          <div className="h-14 md:h-16 pl-5 pr-3 md:pr-2.5 flex justify-between items-center">
            <a href="#home" className="flex items-center group" aria-label="Ana Clara Santos, ir ao início">
              <div className="relative w-8 h-8 md:w-9 md:h-9 group-hover:scale-110 transition-transform">
                <Image src="/logo.png" alt="" fill sizes="40px" className="object-contain" />
              </div>
            </a>

            <div className="hidden md:flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.18em]">
              {linksNav.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={secaoAtiva === link.id ? "true" : undefined}
                  className={`relative px-4 py-2.5 rounded-full transition-colors ${
                    secaoAtiva === link.id ? "text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {secaoAtiva === link.id && (
                    <motion.span
                      layoutId="navAtivo"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/10"
                    />
                  )}
                  <span className="relative">{link.nome}</span>
                </a>
              ))}
              <a
                href="#contato"
                className="ml-2 px-5 py-2.5 rounded-full bg-[#692CB6] text-white hover:bg-[#7c3aed] hover:shadow-[0_0_20px_rgba(105,44,182,0.5)] transition-all"
              >
                Contato
              </a>
            </div>

            {/* BOTÃO DE MENU MOBILE */}
            <button
              onClick={() => setMenuAberto(!menuAberto)}
              className="md:hidden text-zinc-300 hover:text-white p-2 cursor-pointer focus:outline-none"
              aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuAberto}
            >
              {menuAberto ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* MENU MOBILE */}
          <AnimatePresence>
            {menuAberto && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="md:hidden overflow-hidden"
              >
                <div className="px-3 pb-4 flex flex-col gap-1 text-xs font-semibold uppercase tracking-[0.2em]">
                  {[...linksNav, { id: "contato", nome: "Contato" }].map((link) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={fecharMenu}
                      className={`px-4 py-3.5 rounded-2xl transition-colors ${
                        secaoAtiva === link.id ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {link.nome}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* HEADER */}
      <header id="home" onMouseMove={aoMoverHero} onMouseLeave={aoSairHero} className="relative min-h-screen flex items-center justify-center pt-24 pb-12 md:py-0 px-6 overflow-hidden">
        {/* SANTOS de fundo (tablet) */}
        <div className="absolute inset-0 hidden md:flex lg:hidden items-center justify-center overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
          <span className="letras-luz text-[22vw] font-black leading-none uppercase tracking-tighter whitespace-nowrap">
            SANTOS
          </span>
        </div>

        {/* SANTOS de fundo (desktop): a foto ocupa o lugar do "O" */}
        <div className="absolute inset-0 hidden lg:flex items-center justify-center overflow-hidden select-none z-0 pointer-events-none">
          <div className="flex items-center text-[22vw] font-black text-white/[0.05] leading-none uppercase tracking-tighter whitespace-nowrap">
            <span aria-hidden="true" className="letras-luz">SANT</span>
            <div className="relative shrink-0 -mx-[0.1em] w-[1.06em] h-[1.06em] translate-y-[0.02em] pointer-events-auto">
              <FotoPerfil tamanho="w-full h-full" prioridade sizes="(min-width: 1536px) 460px, 360px" />
            </div>
            <span aria-hidden="true" className="letras-luz">S</span>
          </div>
        </div>

        <div className="max-w-7xl w-full flex flex-col-reverse md:flex-row items-center justify-between relative z-10 gap-8 md:gap-0">
          <div className="flex flex-col items-center md:items-start text-center md:text-left z-20">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white mb-2 tracking-tighter leading-[0.95] md:leading-[0.9]">
              ANA <br />
              <span className="text-[#8B5CF6] md:ml-7 pr-2">
                CLARA
              </span>
            </h1>
            <p className="text-zinc-300 text-xs sm:text-base md:text-xl font-medium mt-3 md:mt-6 mb-6 md:mb-10 max-w-xs sm:max-w-md leading-relaxed">
              Desenvolvedora Web | React.js | TypeScript | Next.js | Tailwind CSS | JavaScript | MySQL
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href="/AnaClaraSantosPereira_Curriculo.pdf" download="Currículo_Ana_Clara_Santos_Pereira.pdf">
                <button className="flex items-center border-2 border-[#692CB6] gap-3 text-white font-black px-7 py-3.5 md:px-10 md:py-5 rounded-full uppercase text-[11px] md:text-xs tracking-widest bg-[#692CB6]/20 hover:bg-[#692CB6] transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-[0_0_30px_rgba(105,44,182,0.5)]">
                  Download CV
                  <Download size={15} />
                </button>
              </a>
              <a
                href="#portfolios"
                className="flex items-center border-2 border-white/20 gap-3 text-zinc-200 font-black px-7 py-3.5 md:px-10 md:py-5 rounded-full uppercase text-[11px] md:text-xs tracking-widest hover:border-[#8B5CF6] hover:text-white transition-all duration-300 hover:scale-105"
              >
                Ver projetos
              </a>
            </div>

            <div className="flex gap-3 mt-6">
              <a
                href="https://github.com/AnaClara-S-Pereira"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-3 bg-white/10 border border-white/10 rounded-full hover:border-[#8B5CF6] hover:bg-[#692CB6] text-white hover:scale-110 transition-all"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/ana-pereira-dev/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-3 bg-white/10 border border-white/10 rounded-full hover:border-[#8B5CF6] hover:bg-[#692CB6] text-white hover:scale-110 transition-all"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          <div className="relative z-10 mb-8 md:mb-0 lg:hidden">
            <FotoPerfil tamanho="w-64 h-64 sm:w-80 sm:h-80 md:w-[320px] md:h-[320px]" sizes="(min-width: 640px) 320px, 256px" />
          </div>
        </div>
      </header>

      {/* NÚMEROS */}
      <section aria-label="Resumo" className="relative z-10 border-t border-white/5 bg-[#0e0e12]/70">
        <dl className="max-w-4xl mx-auto grid grid-cols-3 divide-x divide-white/10 px-4 sm:px-6 py-8 md:py-10 text-center">
          {[
            { n: "4", r: "Projetos publicados" },
            { n: "11", r: "Tecnologias no dia a dia" },
            { n: "2", r: "Formações em tecnologia" },
          ].map((x) => (
            <div key={x.r} className="px-2">
              <dd className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">{x.n}</dd>
              <dt className="mt-1 text-[10px] sm:text-xs uppercase tracking-widest text-zinc-500">{x.r}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* SEÇÃO TECNOLOGIAS */}
      <section id="tecnologias" className="py-16 md:py-24 px-4 sm:px-6 relative z-10 bg-[#0f0f14]/60 border-y border-white/5 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex flex-col items-center mb-10 md:mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#8B5CF6] font-bold mb-2">Stack Técnica</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tight text-center">
              Tecnologias & Ferramentas
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-12">
            {tecnologias.map((tech) => (
              <div key={tech.nome} className="group flex flex-col items-center justify-center">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mb-2 md:mb-3 transition-all duration-300 group-hover:-translate-y-2">
                  <Image src={tech.src} alt={tech.nome} fill className="object-contain" unoptimized />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-zinc-400 group-hover:text-white transition-colors tracking-wide">
                  {tech.nome}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* O QUE EU FAÇO */}
      <section id="servicos" className="relative py-16 md:py-24 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-20 items-stretch">
            <div className="flex flex-col justify-between gap-10">
              <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#8B5CF6] font-bold mb-3 block">Especialidades</span>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.05]">
                O que <br className="hidden lg:block" />eu faço
              </h2>
              <p className="mt-6 text-zinc-400 text-base md:text-lg leading-relaxed max-w-md">
                Do desenho da tela ao banco de dados, cuido de cada etapa para que o projeto seja bonito por fora e sólido por dentro.
              </p>
              </div>
              <div>
              <ul className="space-y-3 text-sm text-zinc-300">
                {["Código limpo e organizado", "Foco em quem vai usar", "Entrega com cuidado nos detalhes"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <Check size={16} className="text-[#8B5CF6] shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href="#contato"
                className="group mt-9 inline-flex items-center gap-3 rounded-full border border-[#8B5CF6]/60 bg-[#692CB6]/20 px-7 py-3.5 text-[11px] font-black uppercase tracking-widest text-white transition-all hover:bg-[#692CB6] hover:shadow-[0_0_30px_rgba(105,44,182,0.5)]"
              >
                Vamos conversar
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </a>
              </div>
            </div>

          <div className="flex flex-col">
          <div className="border-t border-white/10 flex-1 flex flex-col">
            {servicos.map(({ icone: Icone, titulo, texto, itens }, i) => {
              const aberto = servicoAberto === i;
              return (
                <div key={titulo} className={`border-b border-white/10 ${aberto ? "flex-1" : ""}`}>
                  <button
                    onClick={() => setServicoAberto(i)}
                    aria-expanded={aberto}
                    aria-controls={`servico-${i}`}
                    className="group w-full flex items-center gap-4 sm:gap-6 py-6 md:py-8 text-left cursor-pointer"
                  >
                    <span className={`font-mono text-sm w-8 shrink-0 transition-colors ${aberto ? "text-[#8B5CF6]" : "text-zinc-600"}`}>
                      0{i + 1}
                    </span>
                    <span className={`flex-1 text-2xl sm:text-3xl md:text-4xl font-black tracking-tight transition-colors ${aberto ? "text-white" : "text-zinc-400 group-hover:text-white"}`}>
                      {titulo}
                    </span>
                    <Icone size={22} className={`hidden sm:block shrink-0 transition-colors ${aberto ? "text-[#8B5CF6]" : "text-zinc-600"}`} />
                    <span
                      className={`relative w-9 h-9 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        aberto ? "bg-[#692CB6] border-[#692CB6] rotate-45" : "border-white/20 group-hover:border-[#8B5CF6]"
                      }`}
                    >
                      <Plus size={18} className="text-white" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {aberto && (
                      <motion.div
                        id={`servico-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-12 sm:pl-14 pb-8 pr-2 sm:pr-14 lg:min-h-[9.5rem]">
                          <p className="text-zinc-300 text-base leading-relaxed mb-5">{texto}</p>
                          <ul className="flex flex-wrap gap-2">
                            {itens.map((item) => (
                              <li key={item} className="text-xs font-semibold text-[#c4b5fd] border border-[#692CB6]/40 bg-[#692CB6]/10 px-3 py-1.5 rounded-full">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          </div>
          </div>
        </motion.div>
      </section>

      {/* COMO EU TRABALHO */}
      <section id="processo" className="relative py-16 md:py-24 px-4 sm:px-6 bg-[#0f0f14]/60 border-y border-white/5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex flex-col items-center mb-12 md:mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#8B5CF6] font-bold mb-2">Processo</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tight text-center">
              Como eu trabalho
            </h2>
          </div>

          <ol className="relative grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
            <div className="hidden md:block absolute top-[22px] left-6 right-6 h-px bg-white/10" aria-hidden="true" />
            {[
              { t: "Entender", d: "Converso para entender o problema real e quem vai usar a solução." },
              { t: "Desenhar", d: "Defino layout, hierarquia e fluxo antes de escrever a primeira linha de código." },
              { t: "Desenvolver", d: "Construo com React, Next.js e TypeScript, pensando em responsividade desde o início." },
              { t: "Entregar", d: "Publico, testo em vários dispositivos e continuo evoluindo o projeto." },
            ].map((e, i) => (
              <li key={e.t} className="relative flex md:flex-col gap-5 md:gap-6">
                <span className="relative z-10 w-11 h-11 shrink-0 rounded-full border-2 border-[#692CB6] bg-[#0a0a0d] flex items-center justify-center font-mono text-sm font-bold text-[#a78bfa]">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-white font-black text-lg mb-2">{e.t}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{e.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
      </section>

      {/* SEÇÃO SOBRE MIM */}
      <section id="sobre" className="relative py-16 md:py-28 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex flex-col items-center mb-10 md:mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#8B5CF6] font-bold mb-2">Minha História</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tight text-center">
              Sobre mim
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* CARD DE CÓDIGO */}
            <div ref={codigoRef} className="bg-[#15151a] border border-white/15 rounded-2xl p-5 sm:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.6)] font-mono text-xs sm:text-sm relative overflow-hidden group hover:border-[#8B5CF6]/60 transition-all duration-300">
              <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>

              <div className="space-y-2 leading-relaxed">
                <p className="text-purple-300">
                  <span className="text-pink-400">const </span> desenvolvedora = &#123;
                </p>

                <div className="pl-4 text-zinc-200 min-h-[8.5rem]">
                  {codigoVisivel && (
                    <Typewriter onInit={(typewriter) => {
                      typewriter
                        .changeDelay(30)
                        .typeString('nome: <span class="text-emerald-300">"Ana Clara Santos Pereira"</span>,<br/>')
                        .typeString('foco: <span class="text-emerald-300">"Full Stack e UI/UX Design"</span>,<br/>')
                        .typeString('localizacao: <span class="text-emerald-300">"Taubaté, SP"</span>,<br/>')
                        .typeString('paixao: <span class="text-emerald-300">"Criar novas ideias com design e tecnologias modernas"</span>,<br/>')
                        .typeString('const_evoluindo: <span class="text-emerald-300">true</span>')
                        .start();
                    }} />
                  )}
                </div>


                <p className="text-purple-300">&#125;;</p>
              </div>
            </div>

            {/* LADO DIREITO */}
            <div className="space-y-4 md:space-y-6 text-zinc-300 text-sm sm:text-base md:text-md leading-relaxed text-left">
              <p>
                Minha história na tecnologia começou no ensino técnico (AMS), onde aprendi a base de lógica de programação. Hoje, cursando Análise e Desenvolvimento de Sistemas, foco meus projetos na linguagem <span className="text-white font-semibold">React.js, Next.js e TypeScript</span>.
              </p>
              <p>
                Gosto de pensar em problemas reais e transformar em interfaces <span className="text-white font-medium">autênticas, bonitas e fáceis de usar</span>. Para mim, o código só faz sentido quando resolve alguma dor de verdade ou ajuda um grupo de pessoas que realmente precisa.
              </p>
            </div>
          </div>

          {/* TRAJETÓRIA */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 md:mt-16">
            {trajetoria.map(({ icone: Icone, titulo, texto }) => (
              <div key={titulo} className="flex gap-4 items-start border-l-2 border-[#692CB6]/60 pl-5">
                <Icone size={20} className="text-[#8B5CF6] shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-bold text-sm sm:text-base mb-1">{titulo}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{texto}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PROJETOS */}
      <section id="portfolios" className="py-16 md:py-28 px-4 sm:px-6 bg-[#0e0e12] border-y border-white/10 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto w-full"
        >
          <div className="flex flex-col items-center mb-10 md:mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#8B5CF6] font-bold mb-2">Portfólio</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tight text-center">
              Projetos em Destaque
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6 max-w-4xl mx-auto w-full [&>*]:max-w-[420px] [&>*]:mx-auto md:[&>*]:max-w-none">
            <CardProjeto
              url="https://bug-cost.vercel.app/"
              repo="https://github.com/AnaClara-S-Pereira/BugCost"
              titulo="BugCost"
              categoria="IA · Produtividade"
              descricao="Envie um log de erro e o faturamento da empresa: a IA estima o tempo fora do ar, calcula o prejuízo em reais, classifica o risco e sugere o código da correção, com relatório em PDF para gestores."
              tecnologias="Next.js | TypeScript | Tailwind CSS | Mistral AI"
            />
            <CardProjeto
              url="https://pluvite.vercel.app/"
              repo="https://github.com/JuliaKarollyne-O-Santos/Pluvite"
              titulo="Pluvite"
              categoria="Impacto social"
              descricao="Plataforma de monitoramento de riscos climáticos com alertas em tempo real e denúncias de problemas urbanos pelos cidadãos."
              tecnologias="TypeScript | JavaScript | Python | PLpgSQL"
            />
            <CardProjeto
              url="https://retroa.vercel.app/"
              repo="https://github.com/AnaClara-S-Pereira/Retroa"
              titulo="Retrôa"
              categoria="E-commerce"
              descricao="E-commerce de antiguidades de todo o Brasil, que dá um novo propósito a peças antigas mostrando a história, a origem e os detalhes de cada item. Tem vitrine com busca e filtros, página de produto e carrinho."
              tecnologias="Next.js | TypeScript | Tailwind CSS | Supabase"
            />
            <CardProjeto
              url="https://rockify-iota.vercel.app"
              repo="https://github.com/AnaClara-S-Pereira/rockify"
              titulo="Rockify"
              categoria="Música"
              descricao="Plataforma web para quem curte rock, metal, punk e cenas alternativas. Pesquise qualquer banda e veja formação, discografia e prévias das músicas. O Livro Negro traz um dossiê automático de cada integrante, e ainda tem quiz de perfil musical e personalização de perfil."
              tecnologias="React | TypeScript | Tailwind CSS | Vite"
            />
          </div>
        </motion.div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="w-full py-16 md:py-24 px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto bg-[#121218] border border-white/15 rounded-3xl p-8 sm:p-10 md:p-14 shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-[0.3em] text-[#8B5CF6] font-bold mb-3 block">
                Vamos Conversar?
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
                Entre em Contato
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed">
                Sinta-se à vontade para enviar uma mensagem sobre parcerias, oportunidades ou para trocar uma ideia!
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-4 w-full md:w-auto shrink-0">
              <a
                href="mailto:pereira.anaclara1303@gmail.com"
                className="flex items-center justify-center gap-3 bg-[#692CB6] hover:bg-[#7c3aed] px-6 py-4 rounded-full text-xs sm:text-sm font-bold text-white transition-colors w-full sm:w-auto overflow-hidden"
              >
                <Mail size={17} className="shrink-0" />
                <span className="truncate">pereira.anaclara1303@gmail.com</span>
              </a>

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={copiarEmail}
                  className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-zinc-300 hover:text-white border border-white/15 hover:border-[#8B5CF6] px-5 py-3 rounded-full transition-colors cursor-pointer"
                >
                  {copiado ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span aria-live="polite">{copiado ? "Copiado!" : "Copiar"}</span>
                </button>
                <a
                  href="https://www.linkedin.com/in/ana-pereira-dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 bg-white/10 border border-white/10 rounded-full hover:border-[#8B5CF6] hover:bg-[#692CB6] text-white transition-colors"
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href="https://github.com/AnaClara-S-Pereira"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3 bg-white/10 border border-white/10 rounded-full hover:border-[#8B5CF6] hover:bg-[#692CB6] text-white transition-colors"
                >
                  <FaGithub size={18} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* VOLTAR AO TOPO */}
      <AnimatePresence>
        {rolou && (
          <motion.a
            href="#home"
            aria-label="Voltar ao topo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-5 right-5 z-40 p-3 rounded-full bg-[#692CB6]/80 border border-[#8B5CF6]/60 text-white backdrop-blur hover:bg-[#692CB6] hover:shadow-[0_0_20px_rgba(105,44,182,0.5)] transition-colors"
          >
            <ArrowUp size={20} />
          </motion.a>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="py-8 flex flex-col items-center gap-4 text-center bg-[#07070a] border-t border-white/10 px-4">
        <nav aria-label="Rodapé" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
          {[...linksNav.slice(1), { id: "contato", nome: "Contato" }].map((l) => (
            <a key={l.id} href={`#${l.id}`} className="hover:text-white transition-colors">
              {l.nome}
            </a>
          ))}
        </nav>
        <p className="text-[10px] sm:text-[11px] tracking-widest uppercase text-zinc-400">
          © 2026 - Desenvolvido por Ana Clara Santos. Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}