
"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "./AuthProvider";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Download" },
    { href: "/history", label: "History" },
    { href: "/stats", label: "Stats" },
  ];

  const handleLogout = () => {
    logout();
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-paper/95 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-3">

        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="shrink-0 font-display text-2xl font-extrabold tracking-tight"
        >
          clip<span className="rounded bg-sun px-1">dock</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 sm:!flex">

          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-mute transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}

          {user ? (
            <button
              onClick={logout}
              className="whitespace-nowrap rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
            >
              Log out ({user.name?.split(" ")[0] || "User"})
            </button>
          ) : (
            <Link
              href="/login"
              className="whitespace-nowrap rounded-full bg-ink px-4 py-1.5 text-sm font-semibold text-paper transition-colors hover:bg-cobalt"
            >
              Log in
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex items-center justify-center rounded-lg border border-line px-3 py-2 text-sm font-semibold transition-colors hover:bg-sun sm:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-line bg-paper sm:hidden"
          >
            <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 py-3">

              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg py-3 text-sm font-medium text-mute transition-colors hover:bg-sun hover:px-3 hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}

              <div className="my-2 border-t border-line" />

              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg py-3 text-left text-sm font-semibold text-ink transition-colors hover:bg-sun hover:px-3"
                >
                  Log out ({user.name?.split(" ")[0] || "User"})
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-lg py-3 text-sm font-semibold text-ink transition-colors hover:bg-sun hover:px-3"
                >
                  Log in
                </Link>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
