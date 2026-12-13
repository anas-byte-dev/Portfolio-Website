'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Download,
  Mail,
  Copy,
  Check,
  MapPin,
  Lock,
  Shield,
  Binary,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { profile } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './icons'
import { TechLogo } from './tech-logos'
import { scrollToSection } from '@/lib/scroll'

const socials = [
  { icon: GithubIcon, href: profile.github, label: 'GitHub' },
  { icon: LinkedinIcon, href: profile.linkedin, label: 'LinkedIn' },
  { icon: LeetCodeIcon, href: profile.leetcode, label: 'LeetCode' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

const primaryStack = [
  { name: 'Java 25', logo: 'java' },
  { name: 'Spring Boot', logo: 'springboot' },
  { name: 'PostgreSQL', logo: 'postgresql' },
  { name: 'React 19', logo: 'react' },
  { name: 'Docker', logo: 'docker' },
  { name: 'JUnit 5', logo: 'junit' },
]

const codeSnippets = {
  lock: {
    name: 'SlotRepository.java',
    subtitle: 'MedPlus · Concurrent OPD Lock',
    icon: Lock,
    code: `public interface SlotRepository extends JpaRepository<Slot, Long> {

  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("""
    SELECT s FROM Slot s
    WHERE s.doctor.id = :doctorId
      AND s.slotTime = :slotTime
      AND s.status = 'AVAILABLE'
  """)
  Optional<Slot> findAvailableForBooking(
    @Param("doctorId") Long doctorId,
    @Param("slotTime") ZonedDateTime slotTime // Asia/Kolkata 30-min
  );
}`,
  },
  rbac: {
    name: 'SecurityConfig.java',
    subtitle: 'MedPlus · 5-Role Stateless JWT',
    icon: Shield,
    code: `@Bean
SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
  return http
    .csrf(AbstractHttpConfigurer::disable)
    .sessionManagement(s -> s.sessionCreationPolicy(STATELESS))
    .authorizeHttpRequests(auth -> auth
      .requestMatchers("/api/public/**").permitAll()
      .requestMatchers("/api/admin/**").hasRole("ADMIN")
      .requestMatchers("/api/hospital/**").hasAnyRole("HOSPITAL", "ADMIN")
      .requestMatchers("/api/doctor/**").hasRole("DOCTOR")
      .requestMatchers("/api/nurse/**").hasRole("NURSE")
      .anyRequest().authenticated()
    )
    .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
    .build();
}`,
  },
  xor: {
    name: 'ImageXorCodec.java',
    subtitle: 'Desktop Utility · O(N) Lossless XOR',
    icon: Binary,
    code: `public static byte[] transform(byte[] data, int key) {
  byte[] result = new byte[data.length];
  byte mask = (byte) key;

  // Single O(N) pass; applying twice restores exact SHA-256 bytes
  for (int i = 0; i < data.length; i++) {
    result[i] = (byte) (data[i] ^ mask);
  }
  return result;
}`,
  },
}

type SnippetKey = keyof typeof codeSnippets

export function Hero() {
  const [emailCopied, setEmailCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email)
    setEmailCopied(true)
    setTimeout(() => setEmailCopied(false), 2000)
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-2rem)] items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8">
        {/* Left Column */}
        <div className="min-w-0">
          {/* Location & Status */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-foreground font-medium">
              Open to SDE / Java / Full Stack Roles
            </span>
            <span className="text-border">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-primary" />
              {profile.location}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="text-balance text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Anas Siddiqui
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-2 font-mono text-base font-semibold text-primary sm:text-xl"
          >
            Software Engineer · Java, Spring Boot &amp; React 19
          </motion.p>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {profile.tagline}
          </motion.p>

          {/* Primary Core Stack Logos */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {primaryStack.map((item) => (
              <div
                key={item.name}
                className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card px-2.5 py-1.5 font-mono text-xs font-medium text-foreground"
              >
                <TechLogo name={item.logo} className="h-4 w-4 shrink-0" />
                <span>{item.name}</span>
              </div>
            ))}
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3"
          >
            <Button
              size="lg"
              className="group justify-center gap-2"
              nativeButton={false}
              render={
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('projects')
                  }}
                />
              }
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="justify-center gap-2 border-border hover:border-primary/60"
              nativeButton={false}
              render={
                <a
                  href={profile.resume}
                  download="Anas_Siddiqui_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <Download className="h-4 w-4 text-primary" />
              Resume PDF
            </Button>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              title={`Copy ${profile.email}`}
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-primary" />
                  <span className="text-primary font-semibold">Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span className="truncate">{profile.email}</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-7 flex flex-wrap items-center gap-2.5"
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/80 px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <Icon className="h-4 w-4 text-primary" />
                <span>{label}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Engineering Code Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="min-w-0"
        >
          <CodeShowcaseCard />
        </motion.div>
      </div>
    </section>
  )
}

function CodeShowcaseCard() {
  const [activeTab, setActiveTab] = useState<SnippetKey>('lock')
  const [copied, setCopied] = useState(false)

  const current = codeSnippets[activeTab]

  const handleCopy = () => {
    navigator.clipboard.writeText(current.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
      {/* Header Tabs */}
      <div className="flex items-center justify-between gap-2 border-b border-border bg-secondary/40 px-3.5 py-2.5">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {(Object.keys(codeSnippets) as SnippetKey[]).map((key) => {
            const tab = codeSnippets[key]
            const Icon = tab.icon
            const isActive = activeTab === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  isActive
                    ? 'bg-card text-primary font-semibold border border-border shadow-2xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.name}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy snippet"
          title="Copy code"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-primary" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Context Strip */}
      <div className="flex items-center justify-between border-b border-border/60 bg-background/40 px-4 py-1.5 font-mono text-[11px] text-muted-foreground">
        <span>{current.subtitle}</span>
        <span>Java 25</span>
      </div>

      {/* Code Block */}
      <AnimatePresence mode="wait">
        <motion.pre
          key={activeTab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.14 }}
          className="w-full overflow-x-auto p-4 sm:p-5 font-mono text-[11.5px] sm:text-xs leading-relaxed text-foreground/90 no-scrollbar"
        >
          <code>{current.code}</code>
        </motion.pre>
      </AnimatePresence>

      {/* Real Shipped Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-t border-border/70 bg-secondary/25 px-4 py-3 font-mono text-[11px]">
        <div>
          <span className="block text-[10px] text-muted-foreground">MedPlus API</span>
          <span className="font-semibold text-foreground">32 Endpoints</span>
        </div>
        <div>
          <span className="block text-[10px] text-muted-foreground">Auth Model</span>
          <span className="font-semibold text-foreground">5-Role RBAC</span>
        </div>
        <div>
          <span className="block text-[10px] text-muted-foreground">Test Suite</span>
          <span className="font-semibold text-foreground">18 JUnit Tests</span>
        </div>
        <div>
          <span className="block text-[10px] text-muted-foreground">XOR Utility</span>
          <span className="font-semibold text-foreground">100% Lossless</span>
        </div>
      </div>
    </div>
  )
}
