"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Leaf } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  function submit(event) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => router.push("/dashboard"), 700);
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#FFF8EF] px-4">
      <div className="grid w-full max-w-[980px] overflow-hidden rounded-[28px] border border-[#173F32]/8 bg-white shadow-[0_24px_70px_rgba(23,63,50,.12)] md:grid-cols-[1fr_1fr]">
        <section className="relative hidden min-h-[620px] overflow-hidden bg-[#173F32] p-10 text-white md:block">
          <div className="absolute -right-20 top-28 h-64 w-64 rounded-full bg-[#FE9254]/80" />
          <div className="absolute -bottom-16 -left-20 h-72 w-72 rounded-full bg-[#E96791]/70" />
          <div className="relative z-10"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#FFC857] text-[#173F32]"><Leaf size={20}/></div><div><p className="font-[family-name:var(--font-fraunces)] text-xl">BUAH&amp;CO.</p><p className="text-[10px] uppercase tracking-[0.16em] text-white/50">Content Studio</p></div></div></div>
          <div className="absolute bottom-12 left-10 right-10 z-10"><p className="font-[family-name:var(--font-fraunces)] text-4xl leading-tight">Fresh content.<br/>Happy people.</p><p className="mt-4 max-w-xs text-sm leading-6 text-white/65">Kelola menu musiman, langganan, dan pengalaman buah yang lebih personal.</p></div>
        </section>
        <section className="flex min-h-[620px] flex-col justify-center p-7 sm:p-12">
          <div className="mb-10 md:hidden"><p className="font-[family-name:var(--font-fraunces)] text-2xl">BUAH&amp;CO.</p></div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#E96791]">Admin portal</p>
          <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-4xl">Welcome back</h1>
          <p className="mt-2 text-sm text-[#173F32]/50">Masuk untuk mengelola website Buah&amp;Co.</p>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block text-sm font-semibold">Email<input required type="email" defaultValue="aira@buahnco.com" className="mt-2 h-12 w-full rounded-xl border border-[#173F32]/12 px-4 outline-none transition focus:border-[#173F32] focus:ring-4 focus:ring-[#173F32]/5"/></label>
            <label className="block text-sm font-semibold">Password<div className="relative mt-2"><input required type={show ? "text" : "password"} defaultValue="buahnco123" className="h-12 w-full rounded-xl border border-[#173F32]/12 px-4 pr-12 outline-none transition focus:border-[#173F32] focus:ring-4 focus:ring-[#173F32]/5"/><button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-3 text-[#173F32]/45">{show ? <EyeOff size={20}/> : <Eye size={20}/>}</button></div></label>
            <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="h-4 w-4 accent-[#173F32]"/>Remember me</label><button type="button" className="font-semibold text-[#E96791]">Forgot password?</button></div>
            <button disabled={loading} className="h-12 w-full rounded-xl bg-[#173F32] text-sm font-bold text-white shadow-lg shadow-[#173F32]/10 disabled:opacity-60">{loading ? "Signing in..." : "Sign in"}</button>
          </form>
        </section>
      </div>
    </main>
  );
}
