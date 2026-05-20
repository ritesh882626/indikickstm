"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { assets, brand } from "@/lib/brand";

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-shell fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto grid h-18 w-full grid-cols-[1fr_auto] items-center bg-cloud/82 px-5 backdrop-blur-xl md:h-20 md:grid-cols-[1fr_auto_auto] md:px-8 lg:px-14">
        <a className="flex items-center gap-3 font-display text-sm font-black uppercase" href="#">
          <Image src={assets.mark} alt="" width={42} height={42} priority />
          <span>{brand.name}</span>
        </a>

        <nav className="hidden items-center gap-8 font-display text-xs font-bold uppercase lg:flex">
          {brand.nav.map((item) => (
            <a className="transition hover:text-energy" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="ml-10 hidden border-b border-energy pb-1 font-display text-xs font-bold uppercase md:inline-flex"
          href="#system"
        >
          Explore Brand
        </a>

        <button
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="grid w-10 gap-1.5 justify-self-end bg-transparent p-2 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span className="h-0.5 bg-jet" />
          <span className="h-0.5 bg-jet" />
          <span className="h-0.5 bg-jet" />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            className="absolute left-4 right-4 top-20 rounded-2xl border border-black/10 bg-white p-4 shadow-2xl shadow-black/10 lg:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
          >
            {brand.nav.map((item, index) => (
              <a
                className="flex min-h-14 items-center justify-between border-b border-black/10 font-display text-lg font-black uppercase last:border-0"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
                <span className="text-xs text-energy">0{index + 1}</span>
              </a>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
