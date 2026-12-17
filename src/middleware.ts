import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()
  
  // 1. Redirect www to non-www to fix canonical_elsewhere SEO issue
  if (url.hostname === 'www.ghulam-mustafa.com') {
    url.hostname = 'ghulam-mustafa.com'
    return NextResponse.redirect(url, 301)
  }

  // 1b. Duplicate Vercel domain -> canonical domain (308, preserves path)
  if ((request.headers.get('host') || url.hostname) === 'resume-ghulam.vercel.app') {
    url.hostname = 'ghulam-mustafa.com'
    url.protocol = 'https:'
    url.port = ''
    return NextResponse.redirect(url, 308)
  }

  // 2. Subdomain routing for agency.ghulam-mustafa.com
  const hostname = request.headers.get('host') || url.hostname || ''
  const isAgencySubdomain = hostname.startsWith('agency.') || hostname === 'agency.ghulam-mustafa.com'

  if (isAgencySubdomain) {
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-is-agency', '1')
    requestHeaders.set('x-subdomain', 'agency')

    if (url.pathname === '/sitemap.xml') {
      return NextResponse.rewrite(new URL('/api/agency-sitemap', request.url), {
        request: { headers: requestHeaders },
      })
    }
    if (url.pathname === '/robots.txt') {
      return NextResponse.rewrite(new URL('/api/agency-robots', request.url), {
        request: { headers: requestHeaders },
      })
    }
    if (url.pathname === '/llms.txt') {
      return NextResponse.rewrite(new URL('/api/agency-llms', request.url), {
        request: { headers: requestHeaders },
      })
    }
    if (url.pathname === '/llms-full.txt') {
      // Header flag: rewrite query strings are not reliably forwarded.
      requestHeaders.set('x-agency-llms-full', '1')
      return NextResponse.rewrite(new URL('/api/agency-llms', request.url), {
        request: { headers: requestHeaders },
      })
    }
    if (url.pathname === '/agency' || url.pathname === '/agency/') {
      url.pathname = '/'
      return NextResponse.redirect(url, 301)
    }
    if (url.pathname.startsWith('/agency/')) {
      url.pathname = url.pathname.replace(/^\/agency/, '')
      return NextResponse.redirect(url, 301)
    }
    if (url.pathname === '/') {
      return NextResponse.rewrite(new URL('/agency', request.url), {
        request: { headers: requestHeaders },
      })
    }
    return NextResponse.rewrite(new URL(`/agency${url.pathname}`, request.url), {
      request: { headers: requestHeaders },
    })
  }

  const userAgent = request.headers.get('user-agent') || ''
  
  // 3. If the user agent is curl, wget, or HTTPie and they are hitting the root domain
  const isTerminalClient = userAgent.startsWith('curl/') || userAgent.startsWith('Wget/') || userAgent.startsWith('HTTPie/')
  
  if (isTerminalClient && request.nextUrl.pathname === '/') {
    // Rewrite to our dedicated CLI API route
    return NextResponse.rewrite(new URL('/api/cli', request.url))
  }

  return NextResponse.next()
}

// Run middleware on all paths except static assets. The three .txt files are
// matched explicitly so the agency host can rewrite them to the agency
// robots/llms routes above; other .txt downloads stay excluded.
export const config = {
  matcher: [
    '/robots.txt',
    '/llms.txt',
    '/llms-full.txt',
    '/((?!api|_next/static|_next/image|favicon.ico|assets|.*\\.(?:png|jpg|jpeg|svg|ico|md|txt|pdf|mp4|vtt)).*)',
  ],
}
