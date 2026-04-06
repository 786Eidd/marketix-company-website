"use client";

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Logo from '@/app/assets/logo.png'
import { FiChevronDown, FiX, FiMenu } from 'react-icons/fi'
import {
  FaBullhorn, FaCode, FaSearch, FaVideo,
  FaPaintBrush, FaPython, FaRobot, FaCalculator, FaBolt,
  FaArrowRight,
} from 'react-icons/fa'

const services = [
  { icon: <FaBullhorn size={16} />, title: "Digital Marketing", desc: "SEO, ads & growth strategies", href: "/services/digital-marketing" },
  { icon: <FaCode size={16} />, title: "Web Development", desc: "Modern, fast & scalable websites", href: "/services/web-development" },
  { icon: <FaSearch size={16} />, title: "SEO Optimization", desc: "Rank higher, get found faster", href: "/services/seo-optimization" },
  { icon: <FaVideo size={16} />, title: "Video Editing", desc: "Cinematic edits & motion graphics", href: "/services/video-editing" },
  { icon: <FaPaintBrush size={16} />, title: "Graphic Designing", desc: "Stunning visuals & brand identity", href: "/services/graphic-designing" },
  { icon: <FaPython size={16} />, title: "Python Development", desc: "Scripts, bots & backend systems", href: "/services/python-development" },
  { icon: <FaRobot size={16} />, title: "AI Automation", desc: "Smart workflows & AI integrations", href: "/services/ai-automation" },
  { icon: <FaCalculator size={16} />, title: "Bookkeeping", desc: "Clean books & financial clarity", href: "/services/bookkeeping-accounting" },
  { icon: <FaBolt size={16} />, title: "GHL / Go High Level", desc: "CRM setup, funnels & automation", href: "/services/go-high-level" },
]

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Testimonial", href: "/testimonial" },
  { label: "Teams", href: "/teams" },
  { label: "Course", href: "/course" },
  { label: "Pricing", href: "/pricing" },
]

const Navbar = () => {
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const dropdownRef = useRef<HTMLLIElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  /* ── Scroll shadow ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Close desktop dropdown on outside click ── */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node))
        setServicesOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  /* ── Lock body scroll when mobile menu is open ── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const closeAll = () => {
    setServicesOpen(false)
    setMobileOpen(false)
    setMobileServicesOpen(false)
  }

  return (
    <>
      {/* ════════════════════════════════════
          Desktop / Tablet Navbar
      ════════════════════════════════════ */}
      <div className={`fixed z-40 w-full top-4 md:top-8 transition-all duration-300`}>
        <div
          className={`w-11/12 md:w-10/12 mx-auto h-16 md:h-20 px-4 md:px-6 rounded-full flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? 'bg-white/95 backdrop-blur-xl shadow-2xl shadow-gray-900/10'
              : 'bg-white/80 backdrop-blur-md shadow-xl shadow-gray-900/8'
          }`}
        >
          {/* Logo */}
          <Link href="/" onClick={closeAll} className="flex-shrink-0 w-28 md:w-36">
            <Image src={Logo} className="w-full" alt="logo" placeholder="blur" />
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex flex-1 justify-center">
            <ul className="flex items-center gap-6 xl:gap-8">
              {navLinks.slice(0, 2).map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-gray-700 hover:text-blue-600 font-medium text-[15px] transition-colors duration-200 relative group"
                  >
                    {l.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}

              {/* Services Dropdown */}
              <li ref={dropdownRef} className="relative">
                <button
                  onClick={() => setServicesOpen((v) => !v)}
                  className={`flex items-center gap-1 font-medium text-[15px] transition-colors duration-200 relative group ${
                    servicesOpen ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  Services
                  <FiChevronDown
                    size={16}
                    className={`mt-0.5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}
                  />
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 rounded-full transition-all duration-300 ${servicesOpen ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </button>

                {/* Dropdown Panel */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+18px)] z-50 w-[540px] bg-white rounded-2xl shadow-2xl border border-gray-100 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top ${
                    servicesOpen
                      ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                      : 'opacity-0 scale-95 -translate-y-3 pointer-events-none'
                  }`}
                >
                  <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white border-l border-t border-gray-100 rotate-45 rounded-tl-sm" />

                  <div className="px-5 pt-4 pb-3 border-b border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-blue-600">What We Offer</p>
                      <p className="text-sm text-gray-400 mt-0.5">Explore our full range of services</p>
                    </div>
                    <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-2.5 py-1 rounded-full border border-blue-100">9 Services</span>
                  </div>

                  <div className="px-3 py-3 grid grid-cols-3 gap-1.5">
                    {services.map((s, i) => (
                      <Link
                        key={s.title}
                        href={s.href}
                        onClick={closeAll}
                        style={{ transitionDelay: servicesOpen ? `${i * 30}ms` : '0ms' }}
                        className={`group flex flex-col gap-2 p-3 rounded-xl border border-transparent hover:bg-blue-50 hover:border-blue-100 transition-all duration-200 ${
                          servicesOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 group-hover:bg-blue-700 group-hover:scale-110 transition-all duration-200">
                          {s.icon}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 transition-colors leading-tight">{s.title}</p>
                          <p className="text-xs text-gray-400 mt-0.5 leading-snug">{s.desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="px-3 pb-3">
                    <Link
                      href="/services"
                      onClick={closeAll}
                      className="flex items-center justify-center gap-2 w-full text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 transition-colors duration-200"
                    >
                      View All Services <FaArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              </li>

              {navLinks.slice(2).map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-gray-700 hover:text-blue-600 font-medium text-[15px] transition-colors duration-200 relative group"
                  >
                    {l.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex flex-shrink-0">
            <Link
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-full border-2 border-blue-600 hover:border-blue-700 transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5"
            >
              Contact Us
            </Link>
          </div>

          {/* ── Hamburger (mobile/tablet) ── */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden w-10 h-10 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center transition-all duration-200 hover:bg-blue-600 hover:text-white"
            aria-label="Toggle menu"
          >
            <span
              className="transition-all duration-300"
              style={{ transform: mobileOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
            >
              {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </span>
          </button>
        </div>
      </div>

      {/* ════════════════════════════════════
          Mobile Menu Overlay
      ════════════════════════════════════ */}
      {/* Backdrop */}
      <div
        onClick={closeAll}
        className={`fixed inset-0 z-30 bg-gray-900/50 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-in Panel */}
      <div
        ref={mobileMenuRef}
        className={`fixed top-0 right-0 h-full w-[85vw] max-w-sm z-50 lg:hidden bg-white shadow-2xl flex flex-col transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Panel Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <Link href="/" onClick={closeAll}>
            <Image src={Logo} className="w-28" alt="logo" placeholder="blur" />
          </Link>
          <button
            onClick={closeAll}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-red-50 hover:text-red-500 text-gray-500 flex items-center justify-center transition-all duration-200"
          >
            <FiX size={17} />
          </button>
        </div>

        {/* Panel Links */}
        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="flex flex-col gap-1">
            {navLinks.slice(0, 2).map((l, i) => (
              <li
                key={l.href}
                style={{ transitionDelay: mobileOpen ? `${i * 50}ms` : '0ms' }}
                className={`transition-all duration-300 ${mobileOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
              >
                <Link
                  href={l.href}
                  onClick={closeAll}
                  className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium text-[15px] transition-all duration-200"
                >
                  {l.label}
                </Link>
              </li>
            ))}

            {/* Mobile Services Accordion */}
            <li
              style={{ transitionDelay: mobileOpen ? '100ms' : '0ms' }}
              className={`transition-all duration-300 ${mobileOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
            >
              <button
                onClick={() => setMobileServicesOpen((v) => !v)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl font-medium text-[15px] transition-all duration-200 ${
                  mobileServicesOpen ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                Services
                <FiChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Accordion Content */}
              <div
                className="overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ maxHeight: mobileServicesOpen ? '700px' : '0px' }}
              >
                <div className="px-2 pt-2 pb-1 grid grid-cols-1 gap-1">
                  {services.map((s, i) => (
                    <Link
                      key={s.title}
                      href={s.href}
                      onClick={closeAll}
                      style={{ transitionDelay: mobileServicesOpen ? `${i * 25}ms` : '0ms' }}
                      className={`group flex items-center gap-3 p-3 rounded-xl border border-transparent hover:bg-blue-50 hover:border-blue-100 transition-all duration-200 ${
                        mobileServicesOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0 group-hover:bg-blue-700 group-hover:scale-110 transition-all duration-200">
                        {s.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 transition-colors leading-tight truncate">{s.title}</p>
                        <p className="text-xs text-gray-400 leading-snug truncate">{s.desc}</p>
                      </div>
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    onClick={closeAll}
                    className="mt-1 flex items-center justify-center gap-2 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 transition-colors duration-200"
                  >
                    View All Services <FaArrowRight size={11} />
                  </Link>
                </div>
              </div>
            </li>

            {navLinks.slice(2).map((l, i) => (
              <li
                key={l.href}
                style={{ transitionDelay: mobileOpen ? `${(i + 3) * 50}ms` : '0ms' }}
                className={`transition-all duration-300 ${mobileOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
              >
                <Link
                  href={l.href}
                  onClick={closeAll}
                  className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium text-[15px] transition-all duration-200"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Panel Footer CTA */}
        <div
          className="px-4 py-5 border-t border-gray-100"
          style={{ transitionDelay: mobileOpen ? '350ms' : '0ms' }}
        >
          <Link
            href="/contact"
            onClick={closeAll}
            className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-4 rounded-2xl transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/30"
          >
            Contact Us <FaArrowRight size={12} />
          </Link>
          <p className="text-center text-xs text-gray-400 mt-3 font-medium">Marketix International · Gilgit, Pakistan</p>
        </div>
      </div>
    </>
  )
}

export default Navbar