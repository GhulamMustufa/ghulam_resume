import { NextResponse } from 'next/server'
import {
  experiences,
  education,
  skillGroups,
  projects,
  contactDetails,
  socialLinks,
} from '@/data/portfolioData'

export async function GET() {
  const resume = {
    personalInfo: {
      name: 'Ghulam Mustafa',
      title: 'Senior Full-Stack, Mobile & AI Engineer',
      email: contactDetails.find((c) => c.label === 'Email')?.value,
      phone: {
        primary: contactDetails.find((c) => c.label === 'WhatsApp (MY)')?.value,
        secondary: contactDetails.find((c) => c.label === 'WhatsApp (PK)')?.value,
      },
      socials: socialLinks.map((link) => ({
        platform: link.label,
        url: link.href,
      })),
    },
    summary:
      'Senior full-stack, mobile and AI engineer with 5+ years in software development. I build apps with React, Next.js, React Native and Node.js and integrate generative AI using LLMs, RAG and AI agents.',
    experience: experiences.map((exp) => ({
      role: exp.role,
      company: exp.company,
      period: exp.period,
      type: exp.mode,
      headline: exp.highlight,
      achievements: exp.outcomes,
    })),
    skills: skillGroups.map((group) => ({
      category: group.name,
      technologies: group.items,
    })),
    featuredProjects: projects.map((proj) => ({
      name: proj.title,
      category: proj.category,
      techStack: proj.stack,
      summary: {
        problem: typeof proj.problem === 'string' ? proj.problem : proj.shortProblem || '',
        solution: typeof proj.solution === 'string' ? proj.solution : proj.shortSolution || '',
        result: typeof proj.result === 'string' ? proj.result : proj.shortResult || '',
      },
      metrics: proj.metrics,
      url: proj.url,
    })),
    education: education.map((edu) => ({
      institute: edu.institute,
      degree: edu.degree,
      years: edu.years,
    })),
  }

  // Adding CORS headers so anyone can fetch this from a terminal or frontend
  return NextResponse.json(resume, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Content-Type': 'application/json',
    },
  })
}
