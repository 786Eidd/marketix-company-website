"use client";

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Logo from '@/app/assets/logo.png'
import { FiChevronDown } from 'react-icons/fi'
import {
  FaBullhorn,
  FaCode,
  FaSearch,
  FaVideo,
  FaPaintBrush,
  FaPython,
  FaRobot,
  FaCalculator,
  FaBolt,
} from 'react-icons/fa'

const services = [
  {
    icon: <FaBullhorn size={18} />,
    title: "Digital Marketing",
    desc: "SEO, ads & growth strategies",
    href: "/services/digital-marketing",
  },
  {
    icon: <FaCode size={18} />,
    title: "Web Development",
    desc: "Modern, fast & scalable websites",
    href: "/services/web-development",
  },
  {
    icon: <FaSearch size={18} />,
    title: "SEO Optimization",
    desc: "Rank higher, get found faster",
    href: "/services/seo-optimization",
  },
  {
    icon: <FaVideo size={18} />,
    title: "Video Editing",
    desc: "Cinematic edits & motion graphics",
    href: "/services/video-editing",
  },
  {
    icon: <FaPaintBrush size={18} />,
    title: "Graphic Designing",
    desc: "Stunning visuals & brand identity",
    href: "/services/graphic-designing",
  },
  {
    icon: <FaPython size={18} />,
    title: "Python Development",
    desc: "Scripts, bots & backend systems",
    href: "/services/python-development",
  },
  {
    icon: <FaRobot size={18} />,
    title: "AI Automation",
    desc: "Smart workflows & AI integrations",
    href: "/services/ai-automation",
  },
  {
    icon: <FaCalculator size={18} />,
    title: "Bookkeeping & Accounting",
    desc: "Clean books & financial clarity",
    href: "/services/bookkeeping-accounting",
  },
  {
    icon: <FaBolt size={18} />,
    title: "GHL / Go High Level",
    desc: "CRM setup, funnels & automation",
    href: "/services/go-high-level",
  },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <div className='fixed z-40 w-full top-8'>
      <div className='w-10/12 h-20 p-4 m-auto rounded-full bg-white/60 backdrop-blur-md shadow-2xl flex items-center justify-between'>

        {/* Logo */}
        <div className='w-2/12'>
          <Image src={Logo} className='w-7/12' alt='logo' placeholder='blur' />
        </div>

        {/* Nav Links */}
        <nav className='w-6/12'>
          <ul className='flex w-full items-center gap-8 justify-between'>

            <li className='hover:text-blue-700 text-lg cursor-pointer transition-colors duration-200'>
              <Link href="/">Home</Link>
            </li>

            <li className='hover:text-blue-700 text-lg cursor-pointer transition-colors duration-200'>
              <Link href="/about">About</Link>
            </li>

            {/* ── Services Dropdown ── */}
            <li ref={dropdownRef} className='relative'>
              <button
                onClick={() => setOpen((v) => !v)}
                className={`flex items-center gap-1 text-lg font-medium cursor-pointer transition-colors duration-200 ${
                  open ? 'text-blue-600' : 'text-gray-800 hover:text-blue-700'
                }`}
                aria-haspopup="true"
                aria-expanded={open}
              >
                Services
                <FiChevronDown
                  className={`mt-0.5 transition-transform duration-300 ${
                    open ? 'rotate-180 text-blue-600' : ''
                  }`}
                  size={18}
                />
              </button>

              {/* Dropdown Panel */}
              <div
                className={`
                  absolute left-1/2 -translate-x-1/2 top-[calc(100%+18px)] z-50
                  w-[540px] bg-white rounded-2xl shadow-2xl border border-gray-100
                  transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top
                  ${open
                    ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}
                `}
              >
                {/* Arrow tip */}
                <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white border-l border-t border-gray-100 rotate-45 rounded-tl-sm" />

                {/* Header */}
                <div className="px-5 pt-4 pb-3 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-600">What We Offer</p>
                    <p className="text-sm text-gray-400 mt-0.5">Explore our full range of services</p>
                  </div>
                  <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                    9 Services
                  </span>
                </div>

                {/* Grid — 3 columns */}
                <div className="px-3 py-3 grid grid-cols-3 gap-1.5">
                  {services.map((s, i) => (
                    <Link
                      key={s.title}
                      href={s.href}
                      onClick={() => setOpen(false)}
                      style={{ transitionDelay: open ? `${i * 35}ms` : '0ms' }}
                      className={`
                        group flex flex-col gap-2 p-3 rounded-xl border border-transparent
                        hover:bg-blue-50 hover:border-blue-100
                        transition-all duration-200 cursor-pointer
                        ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
                      `}
                    >
                      {/* Icon badge — all same blue */}
                      <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 group-hover:bg-blue-700 group-hover:scale-110 transition-all duration-200">
                        {s.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 transition-colors leading-tight">
                          {s.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5 leading-snug">{s.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Footer CTA */}
                <div className="px-3 pb-3">
                  <Link
                    href="/services"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-2 w-full text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 transition-colors duration-200"
                  >
                    View All Services <span>→</span>
                  </Link>
                </div>
              </div>
            </li>
            {/* ── End Services Dropdown ── */}

            <li className='hover:text-blue-700 text-lg cursor-pointer transition-colors duration-200'>
              <Link href="/testimonial">Testimonial</Link>
            </li>

            <li className='hover:text-blue-700 text-lg cursor-pointer transition-colors duration-200'>
              <Link href="/teams">Teams</Link>
            </li>

            <li className='hover:text-blue-700 text-lg cursor-pointer transition-colors duration-200'>
              <Link href="/course">Course</Link>
            </li>

          </ul>
        </nav>

        {/* CTA Button */}
        <button className='bg-blue-700 rounded-full text-lg font-semibold border-2 border-blue-700 hover:bg-white hover:text-blue-700 cursor-pointer text-white h-12 w-2/12 transition-all duration-200'>
          Contact us
        </button>

      </div>
    </div>
  )
}

export default Navbar