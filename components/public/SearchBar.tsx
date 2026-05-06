'use client'

import { Search } from 'lucide-react'

type SearchBarProps = {
  defaultValue?: string
}

export function SearchBar({ defaultValue }: SearchBarProps) {
  return (
    <form className="flex rounded-md border border-[#dcd8cc] bg-[#fdf6e3] shadow-sm focus-within:ring-2 focus-within:ring-[#e6c27a]/20 focus-within:border-[#e6c27a] transition-all">
      <input
        className="min-w-0 flex-1 rounded-l-md px-4 py-3 outline-none bg-transparent text-[#2c241b] placeholder:text-[#4a3d2f]/50"
        defaultValue={defaultValue}
        name="q"
        placeholder="Search articles, authors, or topics..."
        type="search"
      />
      <button className="grid w-14 place-items-center text-[#2c241b] hover:bg-[#e8e4d9] transition-colors rounded-r-md border-l border-[#dcd8cc]" type="submit">
        <Search aria-label="Search" size={20} />
      </button>
    </form>
  )
}
