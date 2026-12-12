"use client";

import { useState } from "react";
import Link from "next/link";
import AdminLayout from "@/components/AdminLayout";
import { Plus, Search, SlidersHorizontal, MoreHorizontal, ArrowLeft } from "lucide-react";

const seedRows = [
  { name: "Mangga Gedong Gincu", meta: "Tropical · Week 1", status: "Published", date: "2 Dec 2026" },
  { name: "Jeruk Bali", meta: "Citrus · Week 1", status: "Published", date: "1 Dec 2026" },
  { name: "Buah Naga Merah", meta: "Tropical · Draft", status: "Draft", date: "30 Nov 2026" },
  { name: "Semangka Premium", meta: "Melon · Scheduled", status: "Scheduled", date: "28 Nov 2026" },
];

export default function DataModulePage({ title, subtitle, action = "Create new", basePath, isEditor = false }) {
  const [query, setQuery] = useState("");
  const rows = seedRows.filter((row) => row.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <AdminLayout title={title}>
      {isEditor ? (
        <div>
          <Link href={basePath} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#173F32]/60"><ArrowLeft size={16}/> Back to {title}</Link>
          <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
            <section className="rounded-2xl border border-[#173F32]/8 bg-white p-5 md:p-6"><h2 className="font-[family-name:var(--font-fraunces)] text-2xl">Create {title.slice(0, -1)}</h2><div className="mt-6 grid gap-5 md:grid-cols-2"><label className="text-sm font-semibold">Name<input className="mt-2 h-11 w-full rounded-lg border border-[#173F32]/12 px-3 font-normal" defaultValue=""/></label><label className="text-sm font-semibold">Status<select className="mt-2 h-11 w-full rounded-lg border border-[#173F32]/12 px-3 font-normal"><option>Draft</option><option>Scheduled</option><option>Published</option></select></label><label className="text-sm font-semibold md:col-span-2">Description<textarea rows={5} className="mt-2 w-full resize-none rounded-lg border border-[#173F32]/12 p-3 font-normal"/></label></div></section>
            <aside className="h-fit rounded-2xl border border-[#173F32]/8 bg-white p-5"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#173F32]/40">Publishing</p><button className="mt-4 h-10 w-full rounded-lg border border-[#173F32]/12 text-sm font-bold">Save draft</button><button className="mt-2 h-10 w-full rounded-lg bg-[#173F32] text-sm font-bold text-white">Publish</button></aside>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-[family-name:var(--font-fraunces)] text-3xl">{title}</h2><p className="mt-1 text-sm text-[#173F32]/50">{subtitle}</p></div><Link href={`${basePath}/new`} className="flex h-10 items-center gap-2 rounded-lg bg-[#173F32] px-4 text-sm font-bold text-white"><Plus size={16}/>{action}</Link></div>
          <div className="overflow-hidden rounded-2xl border border-[#173F32]/8 bg-white">
            <div className="flex flex-wrap items-center gap-2 border-b border-[#173F32]/8 p-4"><div className="flex h-10 min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-[#173F32]/10 px-3 md:max-w-sm"><Search size={16} className="text-[#173F32]/35"/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder={`Search ${title.toLowerCase()}`} className="w-full bg-transparent text-sm outline-none"/></div><button className="flex h-10 items-center gap-2 rounded-lg border border-[#173F32]/10 px-3 text-sm font-semibold"><SlidersHorizontal size={15}/> Filter</button></div>
            <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="border-b border-[#173F32]/8 text-xs uppercase tracking-[0.08em] text-[#173F32]/40"><th className="px-5 py-3">Name</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Modified</th><th className="px-5 py-3"></th></tr></thead><tbody>{rows.map((row)=><tr key={row.name} className="border-b border-[#173F32]/6 text-sm last:border-0 hover:bg-[#FFF8EF]/60"><td className="px-5 py-4"><p className="font-bold">{row.name}</p><p className="mt-1 text-xs text-[#173F32]/45">{row.meta}</p></td><td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${row.status==="Published"?"bg-[#E0EAC1]":row.status==="Draft"?"bg-[#173F32]/8":"bg-[#FFF1C7]"}`}>{row.status}</span></td><td className="px-5 py-4 text-[#173F32]/55">{row.date}</td><td className="px-5 py-4"><button aria-label="More actions" className="ml-auto grid h-8 w-8 place-items-center rounded-lg hover:bg-[#173F32]/5"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div>
            {rows.length===0&&<div className="grid place-items-center py-16 text-sm text-[#173F32]/45">Tidak ada hasil ditemukan.</div>}
          </div>
        </>
      )}
    </AdminLayout>
  );
}
