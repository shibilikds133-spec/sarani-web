'use client'

import { useCallback, useEffect, useRef, useState, useTransition } from 'react'
import {
  Monitor,
  Tablet,
  Smartphone,
  Copy,
  Save,
  RotateCcw,
  Check,
  Loader2,
  Sparkles,
} from 'lucide-react'
import { saveHeroPrompts } from '@/lib/actions/hero-prompts.actions'

// ─── Default prompts ─────────────────────────────────────────────────────────
const DEFAULTS = {
  desktop:
    'A breathtaking cinematic ultrawide hero image (2.53:1) for the Sarani Malayalam digital magazine homepage. Vibrant warm tones, elegant typography-ready composition, depth of field. A student-held open book in golden light, surrounded by flowing Malayalam script calligraphy. School campus in soft bokeh background. Professional editorial photography, 8k, award-winning.',
  tablet:
    'A stunning landscape hero image (16:10) for Sarani Malayalam magazine. Warm amber and cream palette, balanced composition with generous sky for text overlay. A group of young students reading and writing outdoors, soft natural light. Malayalam script elements as decorative accents. Clean editorial style, magazine cover quality.',
  mobile:
    'A beautiful portrait hero image (4:5) for Sarani Malayalam magazine mobile view. Vertical composition, warm earthy tones. A single young student writing at a desk by a sunlit window, Malayalam text visible on open notebooks. Bokeh background, soft cinematic light, magazine-cover quality portrait photography.',
} as const

type Device = 'desktop' | 'tablet' | 'mobile'

interface PromptBlockProps {
  device: Device
  label: string
  description: string
  icon: React.ReactNode
  initialValue: string
  onSaved: (device: Device, value: string, timestamp: Date) => void
  onQuickCopy: (value: string) => void
}

function timeAgo(date: Date | null): string {
  if (!date) return 'Never'
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)
  if (seconds < 60) return 'Just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`
  const days = Math.floor(hours / 24)
  return `${days} day${days > 1 ? 's' : ''} ago`
}

function PromptBlock({
  device,
  label,
  description,
  icon,
  initialValue,
  onSaved,
  onQuickCopy,
}: PromptBlockProps) {
  const [value, setValue] = useState(initialValue)
  const [copied, setCopied] = useState(false)
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const [isPending, startTransition] = useTransition()
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea
  const autoResize = useCallback(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [])

  useEffect(() => {
    autoResize()
  }, [value, autoResize])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      onQuickCopy(value)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback
      const ta = document.createElement('textarea')
      ta.value = value
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleSave = () => {
    setSaveError(null)
    setSaveSuccess(false)
    startTransition(async () => {
      try {
        const result = await saveHeroPrompts({ device, value })
        if (result?.error) {
          setSaveError(result.error)
        } else {
          const now = new Date()
          setSavedAt(now)
          setSaveSuccess(true)
          onSaved(device, value, now)
          setTimeout(() => setSaveSuccess(false), 3000)
        }
      } catch (err) {
        setSaveError(err instanceof Error ? err.message : 'Failed to save')
      }
    })
  }

  const handleReset = () => {
    setValue(DEFAULTS[device])
    setTimeout(autoResize, 50)
  }

  return (
    <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">{icon}</span>
          <div>
            <h3 className="font-semibold text-slate-800 text-sm">{label}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{description}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Copy */}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {copied ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
            {copied ? 'Copied!' : 'Copy Prompt'}
          </button>
          {/* Reset */}
          <button
            type="button"
            onClick={handleReset}
            title="Reset to default"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <RotateCcw size={13} />
            Reset Default
          </button>
        </div>
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => {
          setValue(e.target.value)
          autoResize()
        }}
        rows={5}
        className="w-full resize-none overflow-hidden rounded-md border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-mono text-slate-800 leading-relaxed focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf focus:bg-white outline-none transition-colors"
        placeholder={`Enter ${label.toLowerCase()}…`}
        style={{ minHeight: '120px' }}
      />

      {/* Footer row */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span>Characters: {value.length.toLocaleString()}</span>
          {savedAt && <span>Last updated: {timeAgo(savedAt)}</span>}
        </div>

        <div className="flex items-center gap-2">
          {saveError && (
            <span className="text-xs text-red-600">{saveError}</span>
          )}
          {saveSuccess && (
            <span className="text-xs text-green-600 flex items-center gap-1">
              <Check size={12} /> Saved!
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={isPending}
            className="inline-flex items-center gap-1.5 rounded-md bg-sarani-leaf px-4 py-2 text-xs font-semibold text-white hover:bg-sarani-leaf/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
          >
            {isPending ? (
              <>
                <Loader2 size={13} className="animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <Save size={13} />
                Save Prompt
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-3 text-sm font-medium text-white shadow-xl transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <Check size={15} className="text-green-400" />
      {message}
    </div>
  )
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function HeroPromptManager({
  initialDesktop,
  initialTablet,
  initialMobile,
}: {
  initialDesktop: string
  initialTablet: string
  initialMobile: string
}) {
  const [toastMsg, setToastMsg] = useState('')
  const [toastVisible, setToastVisible] = useState(false)
  const [prompts, setPrompts] = useState({
    desktop: initialDesktop || DEFAULTS.desktop,
    tablet: initialTablet || DEFAULTS.tablet,
    mobile: initialMobile || DEFAULTS.mobile,
  })

  const showToast = (msg: string) => {
    setToastMsg(msg)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 2500)
  }

  const handleQuickCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    showToast(`${label} prompt copied`)
  }

  const handleSaved = (device: Device, value: string) => {
    setPrompts((prev) => ({ ...prev, [device]: value }))
    showToast(`${device.charAt(0).toUpperCase() + device.slice(1)} prompt saved`)
  }

  const blocks: {
    device: Device
    label: string
    description: string
    icon: React.ReactNode
    initialValue: string
  }[] = [
    {
      device: 'desktop',
      label: 'Desktop Hero Prompt',
      description: 'Recommended for 2.53:1 cinematic hero',
      icon: <Monitor size={18} />,
      initialValue: prompts.desktop,
    },
    {
      device: 'tablet',
      label: 'Tablet Hero Prompt',
      description: 'Recommended for 16:10 / 4:3 tablet hero',
      icon: <Tablet size={18} />,
      initialValue: prompts.tablet,
    },
    {
      device: 'mobile',
      label: 'Mobile Hero Prompt',
      description: 'Recommended for 4:5 / 9:16 portrait hero',
      icon: <Smartphone size={18} />,
      initialValue: prompts.mobile,
    },
  ]

  return (
    <>
      <Toast message={toastMsg} visible={toastVisible} />

      <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        {/* Section header */}
        <div className="flex items-center gap-2 mb-5 text-sarani-ink font-semibold border-b border-slate-100 pb-4">
          <Sparkles size={20} className="text-slate-400" />
          <h2>Hero Prompt Manager</h2>
        </div>

        {/* Quick-copy toolbar */}
        <div className="flex flex-wrap items-center gap-2 mb-6 p-3 rounded-md bg-slate-50 border border-slate-200">
          <span className="text-xs font-semibold text-slate-500 mr-1">Quick Copy:</span>
          {([
            ['desktop', 'Copy Desktop', <Monitor key="d" size={13} />],
            ['tablet', 'Copy Tablet', <Tablet key="t" size={13} />],
            ['mobile', 'Copy Mobile', <Smartphone key="m" size={13} />],
          ] as [Device, string, React.ReactNode][]).map(([device, btnLabel, icon]) => (
            <button
              key={device}
              type="button"
              onClick={() => handleQuickCopy(prompts[device], device.charAt(0).toUpperCase() + device.slice(1))}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors shadow-sm"
            >
              {icon}
              {btnLabel}
            </button>
          ))}
        </div>

        {/* Prompt blocks */}
        <div className="space-y-5">
          {blocks.map((block) => (
            <PromptBlock
              key={block.device}
              {...block}
              onSaved={handleSaved}
              onQuickCopy={(val) =>
                handleQuickCopy(val, block.device.charAt(0).toUpperCase() + block.device.slice(1))
              }
            />
          ))}
        </div>
      </section>
    </>
  )
}
