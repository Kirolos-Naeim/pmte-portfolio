"use client";

import { useState, type ReactNode } from "react";
import { Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

export function ProjectGrid({ children, arabic = false }: { children: ReactNode; arabic?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  return <>
    <div className="project-grid" id="project-cards" data-expanded={expanded}>{children}</div>
    <button type="button" className="expand-projects" aria-expanded={expanded} aria-controls="project-cards"
      onClick={() => {
        if (expanded) document.getElementById("projects")?.scrollIntoView({ behavior: "instant" });
        setExpanded(!expanded);
      }}>
      {expanded ? (arabic ? "عرض مشاريع أقل" : "Show fewer projects") : (arabic ? "عرض كل المشاريع" : "Show all projects")}
      <span aria-hidden="true">{expanded ? "−" : "+"}</span>
    </button>
  </>;
}

export function ContactActions({ arabic = false }: { arabic?: boolean }) {
  return <div className="contact-actions">
    <a href="tel:+97126337709"><Phone />{arabic ? "اتصل بنا" : "Call PMTE"}</a>
    <a href="https://wa.me/971508134134" target="_blank" rel="noreferrer"><MessageCircle />{arabic ? "واتساب" : "WhatsApp"}</a>
    <a href="mailto:petrolum@emirates.net.ae"><Mail />{arabic ? "راسلنا" : "Email"}</a>
  </div>;
}

export function QuickLinks({ arabic = false }: { arabic?: boolean }) {
  return <nav className="quick-links" aria-label={arabic ? "روابط سريعة" : "Quick links"}>
    <a href="#services">{arabic ? "الخدمات" : "Services"}</a>
    <a href="#projects">{arabic ? "المشاريع" : "Projects"}</a>
    <a href={arabic ? "/ar/gallery" : "/gallery"}>{arabic ? "الصور" : "Gallery"} <ArrowUpRight size={14} /></a>
  </nav>;
}
