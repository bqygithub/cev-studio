"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async () => {
    console.log("clicked", form);
    if (!form.name || !form.email || !form.message) return;
    setStatus("loading");
    const { data, error } = await supabase
      .from("contact_submissions")
      .insert([form])
      .select();
    console.log("result:", data, error);
    if (error) {
      console.error("Supabase error:", error);
      setStatus("error");
    } else {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <main className="bg-[#0a0a0a] min-h-screen text-[#f0ede6] font-sans">
      {/* NAV */}
      <nav className="flex justify-between items-center px-10 py-7 border-b border-white/5">
        <span className="font-black text-xl tracking-widest uppercase">
          cev<span className="text-[#c8f064]">.</span>studio
        </span>
        <div className="flex gap-8 text-sm text-white/40">
          <a href="#" className="hover:text-white/70 transition-colors">
            Work
          </a>
          <a href="#" className="hover:text-white/70 transition-colors">
            Services
          </a>
          <a href="#contact" className="hover:text-white/70 transition-colors">
            Contact
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-10 pt-20 pb-16">
        <p className="text-xs tracking-[0.25em] text-[#c8f064] uppercase mb-6">
          Digital Studio — Est. 2024
        </p>
        <h1 className="text-[88px] leading-[0.92] font-black uppercase tracking-tight mb-8">
          We build
          <br />
          things that
          <br />
          <span className="text-[#c8f064]">work.</span>
        </h1>
        <p className="text-white/40 text-base max-w-md leading-relaxed mb-12 font-light">
          From product interfaces to brand systems — we craft digital
          experiences that are precise, intentional, and built to last.
        </p>
        <div className="flex gap-2 flex-wrap">
          {[
            "Web Development",
            "Mobile Apps",
            "Brand Identity",
            "3D Modelling",
          ].map((s) => (
            <span
              key={s}
              className="text-xs border border-white/10 text-white/40 px-4 py-2 tracking-wider"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      <hr className="border-white/5 mx-10" />

      {/* CONTACT FORM */}
      <section
        id="contact"
        className="px-10 py-20 grid grid-cols-2 gap-20 items-start"
      >
        <div>
          <h2 className="text-5xl font-black uppercase leading-tight mb-4">
            Start a<br />
            project.
          </h2>
          <p className="text-white/30 text-sm leading-relaxed font-light">
            Tell us what you&apos;re building.
            <br />
            We&apos;ll take it from there.
          </p>
        </div>

        <div className="flex flex-col gap-0">
          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="bg-transparent border-b border-white/10 text-[#f0ede6] placeholder-white/20 py-4 text-sm outline-none focus:border-[#c8f064] transition-colors font-light"
          />
          <input
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="bg-transparent border-b border-white/10 text-[#f0ede6] placeholder-white/20 py-4 text-sm outline-none focus:border-[#c8f064] transition-colors font-light mt-1"
          />
          <textarea
            placeholder="Tell us about your project"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={4}
            className="bg-transparent border-b border-white/10 text-[#f0ede6] placeholder-white/20 py-4 text-sm outline-none focus:border-[#c8f064] transition-colors resize-none font-light mt-1"
          />
          <button
            onClick={handleSubmit}
            disabled={status === "loading"}
            className="mt-8 bg-[#c8f064] text-[#0a0a0a] text-xs font-bold uppercase tracking-widest py-4 px-8 hover:bg-[#d4f577] transition-colors disabled:opacity-50"
          >
            {status === "loading" ? "Sending..." : "Send message →"}
          </button>
          {status === "success" && (
            <p className="text-[#c8f064] text-xs mt-4 tracking-wider">
              Message sent! We&apos;ll be in touch.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-xs mt-4">
              Something went wrong. Please try again.
            </p>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 px-10 py-6 flex justify-between text-xs text-white/20">
        <span>© 2026 cev.studio</span>
        <span>All rights reserved</span>
      </footer>
    </main>
  );
}
