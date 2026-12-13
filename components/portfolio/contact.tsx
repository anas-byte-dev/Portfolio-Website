'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail,
  Phone,
  Send,
  Copy,
  Check,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react'
import confetti from 'canvas-confetti'
import { Button } from '@/components/ui/button'
import { profile } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './icons'

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [isSending, setIsSending] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [submittedEmail, setSubmittedEmail] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2200)
  }

  async function sendViaBrowserFormSubmit() {
    const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        _subject: `[Portfolio] ${form.subject || 'Inquiry'} — from ${form.name}`,
        message: form.message,
        _replyto: form.email,
        _captcha: 'false',
        _template: 'table',
      }),
    })

    const data = await res.json()

    if (data.message && data.message.toLowerCase().includes('activation')) {
      throw new Error(
        `One-time setup needed: FormSubmit sent an activation email to ${profile.email}. Open Gmail (check Spam too) and click Activate once to enable instant delivery.`,
      )
    }

    if (!res.ok || (data.success !== true && data.success !== 'true')) {
      throw new Error(data.message || 'Failed to dispatch message.')
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSending(true)
    setErrorMessage(null)

    try {
      // 1. Try server route first (supports instant Gmail SMTP, Web3Forms, Discord/Telegram webhooks, and server FormSubmit)
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const apiData = await apiRes.json().catch(() => ({}))

      if (!apiRes.ok) {
        if (apiData.needsClientFallback) {
          await sendViaBrowserFormSubmit()
        } else {
          throw new Error(
            apiData.error || 'Could not deliver message from server.',
          )
        }
      } else if (!apiData.success) {
        throw new Error(apiData.error || 'Message was not confirmed.')
      }

      setSubmittedName(form.name)
      setSubmittedEmail(form.email)
      setIsSubmitted(true)
      setForm({ name: '', email: '', subject: '', message: '' })

      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.65 },
      })
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Failed to send message. You can send directly via your email app below.'
      setErrorMessage(msg)
    } finally {
      setIsSending(false)
    }
  }

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(
      form.subject || `Portfolio inquiry from ${form.name || 'Visitor'}`,
    )
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 sm:scroll-mt-24 relative border-t border-border/70 bg-card/25 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="09 · Contact"
            title="Get in Touch"
            subtitle="Seeking Associate / Software Engineer, Java Developer, and Full Stack roles. Immediate joiner, open to relocation."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          {/* Left Column: Direct Contact Cards */}
          <div className="space-y-3.5">
            <div className="group flex items-center justify-between rounded-2xl border border-border bg-card p-4 sm:p-5 transition-colors hover:border-primary/50">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3.5 flex-1 min-w-0"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-mono text-muted-foreground">
                    Email
                  </span>
                  <span className="block truncate font-mono text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {profile.email}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(profile.email, 'email')}
                className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                title="Copy email"
              >
                {copiedKey === 'email' ? (
                  <Check className="h-4 w-4 text-primary" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="group flex items-center justify-between rounded-2xl border border-border bg-card p-4 sm:p-5 transition-colors hover:border-primary/50">
              <a
                href={`tel:${profile.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3.5 flex-1 min-w-0"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-mono text-muted-foreground">
                    Phone
                  </span>
                  <span className="block truncate font-mono text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {profile.phone}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(profile.phone, 'phone')}
                className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                title="Copy phone"
              >
                {copiedKey === 'phone' ? (
                  <Check className="h-4 w-4 text-primary" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl border border-border bg-card p-4 sm:p-5 transition-colors hover:border-primary/50"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <GithubIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="block text-xs font-mono text-muted-foreground">
                  GitHub
                </span>
                <span className="block truncate font-mono text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {profile.githubHandle}
                </span>
              </div>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl border border-border bg-card p-4 sm:p-5 transition-colors hover:border-primary/50"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <LinkedinIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="block text-xs font-mono text-muted-foreground">
                  LinkedIn
                </span>
                <span className="block truncate font-mono text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {profile.linkedinHandle}
                </span>
              </div>
            </a>

            <a
              href={profile.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl border border-border bg-card p-4 sm:p-5 transition-colors hover:border-primary/50"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <LeetCodeIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="block text-xs font-mono text-muted-foreground">
                  LeetCode
                </span>
                <span className="block truncate font-mono text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {profile.leetcodeHandle}
                </span>
              </div>
            </a>
          </div>

          {/* Right Column: Contact Form */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid gap-4"
                >
                  {errorMessage && (
                    <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-xs text-destructive">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <div className="flex-1">
                        <p className="font-semibold">{errorMessage}</p>
                        <button
                          type="button"
                          onClick={handleMailtoFallback}
                          className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] underline hover:opacity-80"
                        >
                          Send via email client instead &rarr;
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <label
                        htmlFor="name"
                        className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        disabled={isSending}
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your name"
                        className="rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary disabled:opacity-60"
                      />
                    </div>

                    <div className="grid gap-1.5">
                      <label
                        htmlFor="email"
                        className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Your Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        disabled={isSending}
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid gap-1.5">
                    <label
                      htmlFor="subject"
                      className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      disabled={isSending}
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      placeholder="Software Engineer Role / Project Inquiry"
                      className="rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary disabled:opacity-60"
                    />
                  </div>

                  <div className="grid gap-1.5">
                    <label
                      htmlFor="message"
                      className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      disabled={isSending}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Share role details, interview schedule, or project inquiry..."
                      className="resize-none rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary disabled:opacity-60"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSending}
                    className="mt-1 w-full min-h-[44px] gap-2"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-8 text-center"
                >
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    Message Delivered
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Thanks, <strong className="text-foreground">{submittedName}</strong>. Your message was sent directly to{' '}
                    <strong className="text-primary">{profile.email}</strong> with{' '}
                    <span className="text-foreground">{submittedEmail}</span> as reply-to.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false)
                      setErrorMessage(null)
                    }}
                    className="mt-6 rounded-lg border border-border bg-secondary/50 px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-primary/50"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
