import { ArrowRight, Check, ChevronDown, Clock3, Info, Menu, Search, Sparkles, Users, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import type { Workshop } from "@/data/workshops";

export function Logo() { return <Link href="/" className="brand" aria-label="Casa Oficina, início"><span className="brand-mark">✦</span><span>casa oficina</span></Link>; }

export function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const links = [{ href: "/", label: "Início" }, { href: "/oficinas", label: "Oficinas" }, { href: "/#como-funciona", label: "Como funciona" }];
  return <header className="site-header"><div className="shell header-inner"><Logo /><nav className={open ? "nav-links open" : "nav-links"}>{links.map(link => <Link key={link.href} href={link.href} className={location === link.href ? "active" : ""} onClick={() => setOpen(false)}>{link.label}</Link>)}<Link href="/reservar" className="header-cta" onClick={() => setOpen(false)}>Reservar uma oficina <ArrowRight size={15} /></Link></nav><button className="mobile-menu" aria-label="Abrir menu" onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button></div></header>;
}

export function SectionLabel({ children }: { children: React.ReactNode }) { return <span className="eyebrow"><Sparkles size={12} /> {children}</span>; }
export function PrimaryButton({ children, href, onClick, type = "button" }: { children: React.ReactNode; href?: string; onClick?: () => void; type?: "button" | "submit" }) { const content = <>{children}<ArrowRight size={16} /></>; return href ? <Link href={href} className="primary-btn">{content}</Link> : <button type={type} className="primary-btn" onClick={onClick}>{content}</button>; }
export function WorkshopCard({ workshop, compact = false }: { workshop: Workshop; compact?: boolean }) { return <article className={`workshop-card accent-${workshop.accent} ${compact ? "compact" : ""}`}><div className="workshop-art"><span>{workshop.icon}</span><small>{workshop.category}</small></div><div className="workshop-body"><div className="workshop-meta"><span>{workshop.duration}</span><span>{workshop.price}</span></div><h3>{workshop.name}</h3><p>{workshop.description}</p><div className="workshop-foot"><span className="level-tag">{workshop.level}</span><Link href={`/reservar/${workshop.id}`} className="text-link">Ver turma <ArrowRight size={14} /></Link></div></div></article>; }
export function SearchBox({ value, onChange }: { value: string; onChange: (value: string) => void }) { return <div className="search-box"><Search size={17} /><input aria-label="Buscar oficina" placeholder="Buscar por nome ou técnica..." value={value} onChange={e => onChange(e.target.value)} /><InfoTip text="Busque por técnica, material ou nome da oficina." /></div>; }
export function InfoTip({ text }: { text: string }) { return <span className="info-tip" title={text} aria-label={text}><Info size={14} /></span>; }
export function LoadingState({ text = "Abrindo o catálogo..." }: { text?: string }) { return <div className="loading-state"><span className="spinner" />{text}</div>; }
export function EmptyState() { return <div className="empty-state"><Search size={25} /><strong>Não encontramos essa oficina.</strong><span>Tente outra palavra ou escolha uma categoria diferente.</span></div>; }
export function Toast({ message, onClose }: { message: string; onClose: () => void }) { return <div className="toast"><span className="toast-check"><Check size={14} /></span><span>{message}</span><button onClick={onClose} aria-label="Fechar aviso"><X size={15} /></button></div>; }
export function SelectField({ label, value, onChange, children }: { label: string; value: string; onChange: (value: string) => void; children: React.ReactNode }) { return <div className="field"><label className="field-label">{label}</label><div className="select-wrap"><select value={value} onChange={e => onChange(e.target.value)}><option value="">Escolha uma opção</option>{children}</select><ChevronDown size={16} /></div></div>; }
export function TrustStrip() { return <div className="trust-strip"><div><Users size={17} /><span>Turmas pequenas</span></div><div><Clock3 size={17} /><span>Materiais incluídos</span></div><div><Check size={17} /><span>Sem experiência prévia</span></div></div>; }
export function Footer() { return <footer className="site-footer"><div className="shell footer-inner"><span className="footer-brand">casa oficina</span><span>Um lugar para fazer com as próprias mãos.</span></div></footer>; }
