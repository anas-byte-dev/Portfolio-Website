'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Download,
  Mail,
  Play,
  Copy,
  Check,
  Terminal,
  Sparkles,
  Database,
  Layers,
  Code2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { profile } from '@/lib/portfolio-data'
import {
  GithubIcon,
  LinkedinIcon,
  JavaIcon,
  SpringIcon,
  ReactIcon,
  MySQLIcon,
} from './icons'
import { scrollToSection } from '@/lib/scroll'

function RoleLineAnimator({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[index % roles.length]
    let timeout: NodeJS.Timeout

    if (!isDeleting && displayedText === currentRole) {
      // Pause at full text so user can read
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayedText === '') {
      // Move to next role line
      setIsDeleting(false)
      setIndex((prev) => (prev + 1) % roles.length)
      timeout = setTimeout(() => {}, 280)
    } else {
      const speed = isDeleting ? 28 : 60
      timeout = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentRole.slice(0, prev.length - 1)
            : currentRole.slice(0, prev.length + 1),
        )
      }, speed)
    }

    return () => clearTimeout(timeout)
  }, [displayedText, isDeleting, index, roles])

  return (
    <div className="mt-5 space-y-3">
      {/* Active Line-by-Line Animated Terminal Prompt */}
      <div className="flex min-h-10 items-center font-mono text-base sm:text-xl">
        <span className="text-muted-foreground mr-2 font-semibold select-none">$</span>
        <span className="font-semibold bg-gradient-to-r from-primary via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
          {displayedText}
        </span>
        <span className="ml-1 inline-block h-5 w-[2.5px] animate-pulse bg-primary" />
      </div>

      {/* Line-by-Line Role Progress Indicators */}
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] sm:text-xs">
        {roles.map((role, idx) => {
          const isActive = idx === index % roles.length
          return (
            <button
              key={role}
              type="button"
              onClick={() => {
                setIndex(idx)
                setDisplayedText('')
                setIsDeleting(false)
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition-all ${
                isActive
                  ? 'border border-primary/50 bg-primary/15 text-primary font-semibold shadow-xs ring-1 ring-primary/30'
                  : 'border border-border/60 bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
              title={`Jump to ${role}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-all ${
                  isActive ? 'bg-primary scale-125' : 'bg-muted-foreground/40'
                }`}
              />
              <span>{role}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

const socials = [
  { icon: GithubIcon, href: profile.github, label: 'GitHub' },
  { icon: LinkedinIcon, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-8 sm:gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        {/* Left Column: Introductions & CTA */}
        <div className="min-w-0">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-primary/30 bg-card/70 px-3 py-1.5 font-mono text-[10px] sm:text-xs text-foreground/90 backdrop-blur-md shadow-xs"
          >
            <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-cyan-500" />
            </span>
            <span className="truncate sm:whitespace-normal">
              Available for Frontend, Java & Full Stack Roles
            </span>
          </motion.div>

          {/* Name Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-balance text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-foreground via-primary to-cyan-400 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </motion.h1>

          {/* Line-by-Line Animated Role Prompt */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <RoleLineAnimator roles={profile.roles} />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 max-w-full text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
          >
            <Button
              size="lg"
              className="group w-full sm:w-auto justify-center gap-2 shadow-lg shadow-primary/20 transition-all hover:shadow-primary/35"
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
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto justify-center gap-2 border-border/80 hover:border-primary/50"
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
              Download Resume
            </Button>
          </motion.div>

          {/* Social Icons with spring lift */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/60 text-muted-foreground shadow-sm backdrop-blur-sm transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
            <div className="hidden sm:block h-4 w-[1px] bg-border" />
            <span className="font-mono text-xs text-muted-foreground w-full sm:w-auto mt-1 sm:mt-0">
              Based in India · Open to Relocate
            </span>
          </motion.div>
        </div>

        {/* Right Column: Interactive Terminal & Floating Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="relative min-w-0"
        >
          {/* Floating Levitating Badges - Desktop only to avoid screen edge clipping on mobile and tablet */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 -left-6 z-20 hidden items-center gap-2 rounded-xl border border-border/80 bg-card/90 px-3 py-1.5 font-mono text-xs font-semibold shadow-lg backdrop-blur-md lg:flex"
          >
            <JavaIcon className="h-4 w-4 text-amber-500 shrink-0" />
            <span>Java 21</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.6,
            }}
            className="absolute -bottom-5 -left-4 z-20 hidden items-center gap-2 rounded-xl border border-border/80 bg-card/90 px-3 py-1.5 font-mono text-xs font-semibold shadow-lg backdrop-blur-md lg:flex"
          >
            <SpringIcon className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Spring Boot</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.2,
            }}
            className="absolute -top-6 -right-4 z-20 hidden items-center gap-2 rounded-xl border border-border/80 bg-card/90 px-3 py-1.5 font-mono text-xs font-semibold shadow-lg backdrop-blur-md lg:flex"
          >
            <ReactIcon className="h-4 w-4 text-sky-400 shrink-0" />
            <span>React.js</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.8,
            }}
            className="absolute -bottom-5 -right-5 z-20 hidden items-center gap-2 rounded-xl border border-border/80 bg-card/90 px-3 py-1.5 font-mono text-xs font-semibold shadow-lg backdrop-blur-md lg:flex"
          >
            <MySQLIcon className="h-4 w-4 text-blue-500 shrink-0" />
            <span>MySQL</span>
          </motion.div>

          <InteractiveTerminalCard />
        </motion.div>
      </div>
    </section>
  )
}

const files = {
  java: {
    name: 'Developer.java',
    icon: Code2,
    code: `package com.anas.portfolio;

@Component
public class Developer {
  private final String name = "Anas Siddiqui";
  private final String[] roles = {
    "Frontend Developer", "Java Developer",
    "Java Full Stack Developer", "Spring Boot Developer"
  };
  private final String[] stack = {
    "Java 21", "Spring Boot 3", "React 19",
    "Apache Kafka", "AWS SQS & SNS", "MySQL"
  };

  @KafkaListener(topics = "portfolio.events")
  public void handleEvent(PortfolioEvent event) {
    log.info("Processing cloud event: {}", event.getId());
  }

  public Status buildSolution() {
    return new Status("Engine online: ready for production!");
  }
}`,
  },
  yml: {
    name: 'application.yml',
    icon: Layers,
    code: `server:
  port: 8080

spring:
  kafka:
    bootstrap-servers: localhost:9092
    consumer:
      group-id: portfolio-group
      auto-offset-reset: earliest
  cloud:
    aws:
      sqs:
        queue: events-queue
      sns:
        topic-arn: arn:aws:sns:us-east-1:123456789012:notifications
  datasource:
    url: jdbc:mysql://localhost:3306/portfolio_db
    driver-class-name: com.mysql.cj.jdbc.Driver
  jpa:
    hibernate:
      ddl-auto: update`,
  },
  sql: {
    name: 'schema.sql',
    icon: Database,
    code: `CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

CREATE TABLE developers (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  specialization VARCHAR(100),
  cloud_messaging VARCHAR(100) DEFAULT 'KAFKA_AWS_SQS',
  status VARCHAR(50) DEFAULT 'ACTIVE'
);`,
  },
}

type FileKey = keyof typeof files

function InteractiveTerminalCard() {
  const [activeTab, setActiveTab] = useState<FileKey>('java')
  const [copied, setCopied] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [logs, setLogs] = useState<string[]>([])
  const [showConsole, setShowConsole] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(files[activeTab].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleRunCode = () => {
    setIsRunning(true)
    setShowConsole(true)
    setLogs(['$ mvn spring-boot:run'])

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        '[INFO] Compiling Developer.java, Kafka listeners & AWS queues...',
      ])
    }, 450)

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        '[INFO] Starting Application using Java 21 on port 8080',
        '2026-09-10 INFO  HikariDataSource : Connected to MySQL db `portfolio_db`',
        '2026-09-10 INFO  KafkaConsumer    : Subscribed to topic `portfolio.events`',
        '2026-09-10 INFO  AwsSqsListener   : Amazon SQS queue listener ready',
      ])
    }, 950)

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        '[SUCCESS] Tomcat initialized on port 8080 (http)',
        '>> Anas Siddiqui: Ready to engineer high-impact solutions!',
      ])
      setIsRunning(false)
    }, 1500)
  }

  return (
    <div className="relative">
      {/* Ambient Glow behind terminal */}
      <div
        aria-hidden="true"
        className="absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-tr from-primary/25 via-indigo-500/15 to-cyan-400/20 blur-2xl"
      />

      <div className="overflow-hidden rounded-2xl border border-border/80 bg-card/90 shadow-2xl backdrop-blur-xl">
        {/* Terminal Header & File Tabs */}
        <div className="border-b border-border/80 bg-secondary/40 px-3 sm:px-4 py-2 sm:py-2.5">
          {/* Top row for mobile / unified row for desktop */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber-500/80" />
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500/80" />
            </div>

            {/* Desktop File Switcher Tabs */}
            <div className="hidden sm:flex items-center gap-1 rounded-lg border border-border/50 bg-background/50 p-1">
              {(Object.keys(files) as FileKey[]).map((key) => {
                const file = files[key]
                const Icon = file.icon
                const isActive = activeTab === key && !showConsole
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setActiveTab(key)
                      setShowConsole(false)
                    }}
                    className={`flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                      isActive
                        ? 'bg-card text-primary font-medium shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{file.name}</span>
                  </button>
                )
              })}
            </div>

            {/* Actions: Run & Copy */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleRunCode}
                disabled={isRunning}
                className="inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground disabled:opacity-50 active:scale-95"
                title="Execute & Simulate Application"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>{isRunning ? '...' : 'Run'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border/50 bg-background/50 text-muted-foreground transition-colors hover:text-foreground active:scale-95"
                title="Copy code"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile File Switcher Tabs Row (horizontal swipe, never cramped) */}
          <div className="mt-2 flex sm:hidden items-center gap-1.5 overflow-x-auto no-scrollbar rounded-lg border border-border/60 bg-background/60 p-1 w-full">
            {(Object.keys(files) as FileKey[]).map((key) => {
              const file = files[key]
              const Icon = file.icon
              const isActive = activeTab === key && !showConsole
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setActiveTab(key)
                    setShowConsole(false)
                  }}
                  className={`flex shrink-0 items-center justify-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-card text-primary font-semibold shadow-xs border border-border/80'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-3 w-3 shrink-0" />
                  <span>{file.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Code / Console Area */}
        <AnimatePresence mode="wait">
          {!showConsole ? (
            <motion.pre
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="w-full max-w-full overflow-x-auto p-3.5 sm:p-5 font-mono text-[11px] sm:text-[12.5px] leading-relaxed text-foreground/90 select-text no-scrollbar break-normal"
            >
              <code>{files[activeTab].code}</code>
            </motion.pre>
          ) : (
            <motion.div
              key="console"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-5 font-mono text-xs leading-relaxed"
            >
              <div className="mb-3 flex items-center justify-between border-b border-border/60 pb-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-primary" />
                  <span>Spring Boot Console Output</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowConsole(false)}
                  className="text-[11px] underline hover:text-foreground"
                >
                  Return to Code
                </button>
              </div>

              <div className="space-y-1.5">
                {logs.map((log, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={
                      log.includes('[SUCCESS]') || log.includes('>>')
                        ? 'text-cyan-400 font-semibold'
                        : log.includes('2026')
                        ? 'text-indigo-400'
                        : 'text-muted-foreground'
                    }
                  >
                    {log}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer status bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border/60 bg-secondary/30 px-4 py-2 font-mono text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-primary" />
            JVM: HotSpot 64-Bit Server VM
          </span>
          <span>UTF-8 · LF</span>
        </div>
      </div>
    </div>
  )
}
