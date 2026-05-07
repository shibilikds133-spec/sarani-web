'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, User, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Articles', href: '/articles' },
  { label: 'Issues', href: '/issues' },
  { label: 'Categories', href: '/categories' },
  { label: 'Authors', href: '/authors' },
  { label: 'About', href: '/about' },
]

export function Header({
  siteName = 'സരണി',
  hideAuthor = false,
  hideCategory = false
}: {
  siteName?: string
  hideAuthor?: boolean
  hideCategory?: boolean
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [hasScrolled, setHasScrolled] = useState(false)
  const pathname = usePathname()
<<<<<<< HEAD
  const isStudentArea = pathname?.startsWith('/student')
  const currentNavLinks = isStudentArea
    ? [
      ...navLinks,
      { label: 'Leaderboard', href: '/student/leaderboard' },
    ]
    : navLinks
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      setHasScrolled(currentScrollY > 20)

      // Hide header when scrolling down past 100px, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${hasScrolled ? 'bg-[#fdf6e3]/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
        } ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="mx-auto flex h-[102px] w-full items-start justify-between px-6 pt-[30px] sm:px-10 lg:px-[50px]">
        <Link href="/" className="flex shrink-0 flex-col">
          <span className="text-[46px] font-suparna font-normal leading-[0.7] text-[#2c241b]">kcWn</span>
        </Link>

        <nav className="hidden items-start gap-7 pt-[19px] lg:flex xl:gap-[46px]">
<<<<<<< HEAD
  {
    currentNavLinks
=======
          {navLinks
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
      .filter(link => {
        if (hideAuthor && link.label === 'Authors') return false;
        if (hideCategory && link.label === 'Categories') return false;
        return true;
      })
    .map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className="relative pb-[25px] text-[15px] font-bold leading-none text-[#2c241b] transition hover:text-[#4a3d2f]"
      >
        {link.label}
        {(pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))) && (
          <span className="absolute bottom-0 left-0 h-[2px] w-[54px] bg-[#e6c27a]" />
        )}
      </Link>
    ))
  }
        </nav >

        <div className="hidden items-center gap-5 pt-[7px] lg:flex xl:gap-6">
          <Link href="/search" className="text-[#2c241b] transition hover:opacity-70" aria-label="Search">
            <Search size={25} strokeWidth={2} />
          </Link>
          <div className="flex items-center gap-6 border-l border-[#e8e4d9] pl-6">
            <Link
              href="/admin"
              className="flex items-center gap-2 text-[14px] font-bold text-[#2c241b] transition hover:opacity-70"
            >
              <User size={22} strokeWidth={2} />
              <span>Login</span>
            </Link>
            <Link
<<<<<<< HEAD
              href="/signup"
=======
              href="/register"
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
              className="inline-flex h-11 items-center rounded-[5px] border border-[#d8d4c9] px-6 text-[14px] font-bold text-[#2c241b] transition hover:bg-[#f4efe4]"
            >
              Sign Up
            </Link>
          </div>
        </div>

        <button
          className="p-2 text-[#2c241b] lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div >

    { isMobileMenuOpen && (
      <div className="border-t border-[#e8e4d9] bg-[#fdf6e3] lg:hidden">
        <nav className="flex flex-col gap-4 px-6 py-5 sm:px-10">
<<<<<<< HEAD
  {
    currentNavLinks
=======
            {navLinks
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
      .filter(link => {
        if (hideAuthor && link.label === 'Authors') return false;
        if (hideCategory && link.label === 'Categories') return false;
        return true;
      })
    .map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className="text-base font-bold text-[#2c241b]"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {link.label}
      </Link>
    ))
  }
  <div className="flex items-center justify-between border-t border-[#e8e4d9] pt-4">
    <Link href="/search" className="flex items-center gap-2 text-sm font-bold text-[#2c241b]">
      <Search size={18} />
      Search
    </Link>
    <Link href="/admin" className="rounded-[5px] bg-[#2c241b] px-4 py-2 text-sm font-bold text-[#fdf6e3]">
      Login
    </Link>
  </div>
          </nav >
        </div >
      )
}
    </header >
  )
}
