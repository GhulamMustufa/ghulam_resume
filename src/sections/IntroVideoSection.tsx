'use client'

import { motion } from 'framer-motion'
import { track } from '@vercel/analytics/react'

export function IntroVideoSection() {
  return (
    <section className="mb-20 px-4 sm:px-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-elevated)] p-2 shadow-2xl"
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0a0a0a]">
          <video
            className="h-full w-full object-cover"
            controls
            poster="/video_thumbnail.jpg"
            preload="metadata"
            playsInline
            muted
            onPlay={() => track('Play Intro Video')}
          >
            <source src="/intro_video.mp4" type="video/mp4" />
            <track kind="captions" src="/intro-captions.vtt" srcLang="en" label="English" default />
            Your browser does not support the video tag.
          </video>
        </div>
        <details className="px-3 pb-2 pt-3">
          <summary className="cursor-pointer text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]">
            Video transcript
          </summary>
          <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
            Hi, I am Ghulam Mustafa, a senior software engineer focused on AI, full-stack development and
            product engineering. Over the past five years, I have worked in web and mobile applications, SaaS
            products, APIs and AI-powered solutions. What I enjoy most is taking an idea or a complex problem
            and turning it into something that people can actually use, from prototype to production-ready
            product. These days, I am combining software engineering with AI to build more efficient and
            smarter products. Take a look around. You will find some products I&apos;ve contributed to, the
            technologies I have worked with and the problems I love solving. Thanks for stopping by.
          </p>
        </details>
      </motion.div>
    </section>
  )
}
