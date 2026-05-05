"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useLocale } from "@/components/LocaleProvider"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"

const Navbar1 = () => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { tr } = useLocale()

  const navLinks = [
    { label: tr.nav.platform, href: "/platform" },
    { label: tr.nav.agency, href: "/agency" },
    { label: tr.nav.roadmap, href: "/roadmap" },
    { label: tr.nav.insights, href: "/insights" },
    { label: tr.nav.pricing, href: "/pricing" },
    { label: tr.nav.contact, href: "/contact" },
  ]

  const toggleMenu = () => setIsOpen(!isOpen)

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href.split("#")[0]) && href.split("#")[0] !== "/"
  }

  return (
    <div className="w-full py-4 px-5 md:px-8 sticky top-0 z-40">
      <div className="flex items-center justify-between px-5 py-2.5 bg-bg/50 backdrop-blur-md border border-border/60 rounded-full shadow-[0_2px_20px_rgba(0,0,0,0.4)] w-full relative">
        {/* Logo */}
        <Link href="/" className="transition-opacity hover:opacity-80">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="shrink-0"
          >
            <Image
              src="/logo-icon.png"
              alt="ELVQ logo"
              width={32}
              height={32}
              className="h-8 w-auto"
              priority
            />
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-7" aria-label="Main">
          {navLinks.map((item) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              <Link
                href={item.href}
                className={
                  isActive(item.href)
                    ? "text-sm text-fg font-medium transition-colors"
                    : "text-sm text-fg-muted hover:text-fg-secondary transition-colors font-medium"
                }
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Desktop right side: language switcher + CTA */}
        <motion.div
          className="hidden md:flex items-center gap-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <LanguageSwitcher />
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              href="/waitlist"
              className="inline-flex items-center justify-center px-4 py-1.5 text-sm text-bg bg-accent hover:bg-accent-hover rounded-full font-medium transition-colors"
            >
              {tr.nav.joinWaitlist}
            </Link>
          </motion.div>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden flex items-center p-1 rounded-full hover:bg-border transition-colors"
          onClick={toggleMenu}
          whileTap={{ scale: 0.9 }}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <Menu className="h-5 w-5 text-fg" />
        </motion.button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-bg z-50 pt-24 px-6 md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <motion.button
              className="absolute top-5 right-5 p-2 rounded-full border border-border hover:bg-bg-elevated transition-colors"
              onClick={toggleMenu}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              aria-label="Close menu"
            >
              <X className="h-5 w-5 text-fg" />
            </motion.button>

            <div className="flex flex-col space-y-6">
              {navLinks.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <Link
                    href={item.href}
                    className="text-base text-fg font-medium hover:text-fg-secondary transition-colors"
                    onClick={toggleMenu}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                exit={{ opacity: 0, y: 20 }}
                className="pt-4 border-t border-border flex flex-col gap-4"
              >
                <LanguageSwitcher />
                <Link
                  href="/waitlist"
                  className="inline-flex items-center justify-center w-full px-5 py-3 text-base text-bg bg-accent hover:bg-accent-hover rounded-full font-medium transition-colors"
                  onClick={toggleMenu}
                >
                  {tr.nav.joinWaitlist}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { Navbar1 }
