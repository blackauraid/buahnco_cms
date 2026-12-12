"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell, ChevronDown, ChevronLeft, CircleHelp, ExternalLink, LayoutDashboard,
  Leaf, Menu, MessageCircleQuestion, Package, Settings, ShoppingBag,
  Sparkles, TicketPercent, Users, Image as ImageIcon, FileText, Search,
  Contact, LogOut,
} from "lucide-react";

const groups = [
  { label: "Overview", items: [{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }] },
  { label: "Content Management", items: [
    { label: "Seasonal Menu", href: "/seasonal-menu", icon: Leaf },
    { label: "Subscriptions", href: "/subscriptions", icon: ShoppingBag },
    { label: "Promotions", href: "/promotions", icon: TicketPercent },
    { label: "Personalized Quiz", href: "/quiz", icon: CircleHelp },
    { label: "Website Content", href: "/website-content", icon: FileText },
    { label: "Media Library", href: "/media", icon: ImageIcon },
    { label: "FAQ", href: "/faq", icon: MessageCircleQuestion },
  ] },
  { label: "Personalization", items: [
    { label: "Quiz Responses", href: "/quiz/responses", icon: Sparkles },
  ] },
  { label: "Administration", items: [
    { label: "Admin Users", href: "/users", icon: Users },
    { label: "Settings", href: "/settings", icon: Settings },
  ] },
];

export default function AdminLayout({ children, title }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebar = (
    <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-[#173F32] text-white transition-all duration-300 lg:sticky lg:top-0 lg:h-screen ${collapsed ? "lg:w-[82px]" : "lg:w-[260px]"} ${mobileOpen ? "w-[260px]" : "w-0 overflow-hidden lg:overflow-visible"}`}>
      <div className="flex h-[72px] items-center border-b border-white/10 px-5">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#FFC857] font-black text-[#173F32]">B</div>
        {!collapsed && <div className="ml-3"><p className="font-[family-name:var(--font-fraunces)] text-lg leading-none">BUAH&amp;CO.</p><p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/50">Content Studio</p></div>}
      </div>
      <nav className="scrollbar-none flex-1 overflow-y-auto px-3 py-5">
        {groups.map((group) => (
          <div key={group.label} className="mb-5">
            {!collapsed && <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">{group.label}</p>}
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} title={collapsed ? item.label : undefined}
                    className={`flex h-10 items-center rounded-lg px-3 text-sm transition ${active ? "bg-white text-[#173F32] shadow-sm" : "text-white/72 hover:bg-white/8 hover:text-white"} ${collapsed ? "justify-center" : "gap-3"}`}>
                    <Icon size={17} strokeWidth={active ? 2.4 : 1.8} />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <button onClick={() => setCollapsed(!collapsed)} className="absolute -right-3 bottom-6 hidden h-7 w-7 place-items-center rounded-full border border-[#173F32]/10 bg-white text-[#173F32] shadow-md lg:grid">
        <ChevronLeft size={15} className={`transition-transform ${collapsed ? "rotate-180" : ""}`} />
      </button>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#FFF8EF] lg:flex">
      {sidebar}
      {mobileOpen && <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-black/30 lg:hidden" />}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#173F32]/8 bg-white/95 px-4 backdrop-blur lg:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="grid h-10 w-10 place-items-center rounded-lg border border-[#173F32]/10 lg:hidden"><Menu size={20} /></button>
            <div className="hidden sm:block"><p className="text-xs text-[#173F32]/45">Content Management</p><h1 className="font-[family-name:var(--font-fraunces)] text-xl">{title}</h1></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-lg border border-[#173F32]/10 bg-[#FFF8EF] px-3 py-2 md:flex"><Search size={15} className="text-[#173F32]/40" /><input aria-label="Global search" placeholder="Search" className="w-28 bg-transparent text-sm outline-none" /></div>
            <Link href="/" target="_blank" className="hidden h-10 items-center gap-2 rounded-lg border border-[#173F32]/10 px-3 text-sm font-semibold hover:bg-[#FFF8EF] sm:flex">View Website <ExternalLink size={14} /></Link>
            <button aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-lg hover:bg-[#173F32]/5"><Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#E96791]" /></button>
            <button className="flex items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-[#173F32]/5"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#E0EAC1] text-xs font-bold">AN</span><ChevronDown size={14} /></button>
          </div>
        </header>
        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
