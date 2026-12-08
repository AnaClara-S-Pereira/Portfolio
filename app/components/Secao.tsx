import type { ReactNode } from "react";
import { motion } from "framer-motion";

// Faz o conteúdo da seção aparecer subindo quando entra na tela
export function Aparecer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TituloSecao({ etiqueta, titulo, grande = false }: { etiqueta: string; titulo: string; grande?: boolean }) {
  return (
    <div className="flex flex-col items-center mb-10 md:mb-16">
      <span className="text-xs uppercase tracking-[0.3em] text-[#8B5CF6] font-bold mb-2">{etiqueta}</span>
      <h2
        className={`font-black text-white tracking-tight text-center ${
          grande ? "text-3xl sm:text-4xl md:text-6xl" : "text-2xl sm:text-3xl md:text-5xl"
        }`}
      >
        {titulo}
      </h2>
    </div>
  );
}
