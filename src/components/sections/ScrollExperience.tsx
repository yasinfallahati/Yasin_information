"use client";

import { useRef } from "react";
import { useParams } from "next/navigation";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Locale } from "@/types/project";

const copy = {
  fa: { eyebrow: "از ایده تا اجرا", title: "پیچیدگی کمتر.\nامکان‌های بیشتر.", text: "کد فقط شروع ماجراست. سیستم‌هایی می‌سازم که فکر می‌کنند، کارهای تکراری را انجام می‌دهند و ایده‌ها را به محصول تبدیل می‌کنند.", labels: ["هوش مصنوعی، نزدیک به شما", "کارهای تکراری، خودکار", "از بک‌اند تا تجربه کاربر"] },
  en: { eyebrow: "FROM IDEA TO IMPACT", title: "Less friction.\nMore possibility.", text: "Code is just the beginning. I build systems that think, automate the repetitive, and turn ideas into products you can use.", labels: ["Intelligence, on your terms", "Repetition, automated", "From backend to experience"] },
  de: { eyebrow: "VON DER IDEE ZUR WIRKUNG", title: "Weniger Hürden.\nMehr Möglichkeiten.", text: "Code ist erst der Anfang. Ich baue Systeme, die denken, Routine automatisieren und Ideen in nutzbare Produkte verwandeln.", labels: ["Intelligenz, lokal gedacht", "Routine, automatisiert", "Vom Backend zum Erlebnis"] },
};

export default function ScrollExperience() {
  const ref = useRef<HTMLElement>(null);
  const locale = (useParams().locale as Locale) || "fa";
  const t = copy[locale];
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, .5, 1], [38, 0, -18]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const scale = useTransform(scrollYProgress, [0, .5, 1], [.85, 1, .95]);
  return (
    <section id="experience" ref={ref} className="experience-section">
      <div className="experience-intro"><span className="editorial-label">01 / {t.eyebrow}</span><h2>{t.title}</h2><p>{t.text}</p></div>
      <div className="stack-perspective">
        <motion.div className="system-stack" style={reduce ? {} : { rotateX, rotateY, y, scale }}>
          {["AI", "AUTOMATION", "FULL-STACK"].map((name, i) => <div key={name} className={`system-layer layer-${i}`}><div className="layer-index">0{i + 1}<span>↗</span></div><div className="layer-symbol" aria-hidden="true">{["✳", "⌘", "</>"][i]}</div><h3>{name}</h3><p>{t.labels[i]}</p><div className="layer-trace" /></div>)}
        </motion.div>
      </div>
    </section>
  );
}
