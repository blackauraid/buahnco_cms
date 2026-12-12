"use client";

import AdminLayout from "@/components/AdminLayout";
import { ArrowUpRight, Leaf, Package, TicketPercent, MessageCircleQuestion, Plus, Upload, CalendarDays } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const trend = [
  { name: "Mon", value: 18 }, { name: "Tue", value: 26 }, { name: "Wed", value: 22 },
  { name: "Thu", value: 38 }, { name: "Fri", value: 31 }, { name: "Sat", value: 48 }, { name: "Sun", value: 42 },
];

const cards = [
  { label: "Active seasonal fruits", value: "12", change: "+3 this week", icon: Leaf, color: "bg-[#E0EAC1]" },
  { label: "Published packages", value: "6", change: "2 featured", icon: Package, color: "bg-[#FFF1C7]" },
  { label: "Active promotions", value: "4", change: "1 ending soon", icon: TicketPercent, color: "bg-[#FFD8D0]" },
  { label: "Quiz responses", value: "248", change: "+18.2% mock", icon: MessageCircleQuestion, color: "bg-[#F7D6E2]" },
];

export default function DashboardPage() {
  return (
    <AdminLayout title="Dashboard">
      <div className="mb-6 flex items-end justify-between">
        <div><p className="text-sm text-[#173F32]/55">Wednesday, 2 December 2026</p><h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-3xl">Good morning, Aira 🌱</h2></div>
        <button className="hidden h-10 items-center gap-2 rounded-lg bg-[#173F32] px-4 text-sm font-semibold text-white shadow-sm sm:flex"><Plus size={16}/> Quick create</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return <div key={card.label} className="rounded-2xl border border-[#173F32]/8 bg-white p-5 shadow-[0_8px_30px_rgba(23,63,50,.04)]"><div className="flex justify-between"><div className={`grid h-10 w-10 place-items-center rounded-xl ${card.color}`}><Icon size={19}/></div><ArrowUpRight size={16} className="text-[#173F32]/30"/></div><p className="mt-5 text-sm text-[#173F32]/55">{card.label}</p><p className="mt-1 text-3xl font-bold">{card.value}</p><p className="mt-2 text-xs font-semibold text-[#5A7C6F]">{card.change}</p></div>
        })}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[2fr_1fr]">
        <section className="rounded-2xl border border-[#173F32]/8 bg-white p-5 md:p-6">
          <div className="flex items-start justify-between"><div><h3 className="font-[family-name:var(--font-fraunces)] text-xl">Quiz completion trend</h3><p className="mt-1 text-sm text-[#173F32]/45">Mock analytics · Last 7 days</p></div><span className="rounded-full bg-[#E0EAC1] px-3 py-1 text-xs font-bold">+18.2%</span></div>
          <div className="mt-6 h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trend}><defs><linearGradient id="chart" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#FE9254" stopOpacity={0.28}/><stop offset="95%" stopColor="#FE9254" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="#173F32" strokeOpacity={0.08}/><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill:"#173F32", opacity:.5, fontSize:12}}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#173F32", opacity:.5, fontSize:12}}/><Tooltip/><Area type="monotone" dataKey="value" stroke="#FE9254" strokeWidth={3} fill="url(#chart)"/></AreaChart></ResponsiveContainer></div>
        </section>
        <section className="rounded-2xl border border-[#173F32]/8 bg-white p-5 md:p-6"><h3 className="font-[family-name:var(--font-fraunces)] text-xl">Quick actions</h3><div className="mt-4 space-y-2">{[{icon:Plus,label:"Add seasonal fruit",href:"/seasonal-menu/new"},{icon:Upload,label:"Upload media",href:"/media"},{icon:CalendarDays,label:"Schedule promotion",href:"/promotions/new"}].map((item)=>{const Icon=item.icon;return <a key={item.label} href={item.href} className="flex h-12 items-center gap-3 rounded-xl border border-[#173F32]/8 px-3 text-sm font-semibold hover:border-[#173F32]/20 hover:bg-[#FFF8EF]"><Icon size={17}/>{item.label}<ArrowUpRight size={14} className="ml-auto text-[#173F32]/35"/></a>})}</div></section>
      </div>
    </AdminLayout>
  );
}
