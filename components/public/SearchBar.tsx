'use client'

import { useTransition } from 'react'
import { Search, Loader2 } from 'lucide-react'

type SearchBarProps = {
  defaultValue?: string
}

export function SearchBar({ defaultValue }: SearchBarProps) {
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const form = e.currentTarget
    startTransition(() => {
      // Let the native form submit proceed; transition tracks the navigation
      form.submit()
    })
  }

  return (
    <form
      className="flex rounded-md border border-[#dcd8cc] bg-[#fdf6e3] shadow-sm focus-within:ring-2 focus-within:ring-[#e6c27a]/20 focus-within:border-[#e6c27a] transition-all"
      onSubmit={handleSubmit}
    >
      <input
        className="min-w-0 flex-1 rounded-l-md px-4 py-3 outline-none bg-transparent text-[#2c241b] placeholder:text-[#4a3d2f]/50"
        defaultValue={defaultValue}
        name="q"
        placeholder="Search articles, authors, or topics..."
        type="search"
      />
      <button
        className="grid w-14 place-items-center text-[#2c241b] hover:bg-[#e8e4d9] transition-colors rounded-r-md border-l border-[#dcd8cc] disabled:opacity-50 disabled:cursor-not-allowed"
        type="submit"
        disabled={isPending}
        aria-label={isPending ? 'Searching...' : 'Search'}
      >
        {isPending ? (
          <Loader2 size={20} className="animate-spin" />
        ) : (
          <Search size={20} />
        )}
      </button>
    </form>
  )
}
