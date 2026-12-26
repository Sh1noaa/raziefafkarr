// Strict client-side security helpers: URL scheme allowlist, email anti-harvester assembly, hash allowlist

export function safeExternalUrl(rawUrl, { allowMailto = false } = {}) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return '#'
  try {
    const parsed = new URL(rawUrl.trim())
    if (parsed.protocol === 'https:') return parsed.toString()
    if (allowMailto && parsed.protocol === 'mailto:') return parsed.toString()
    return '#'
  } catch {
    return '#'
  }
}

export function decodeObfuscatedEmail(userCodes, domainCodes) {
  const user = String.fromCharCode(...userCodes)
  const domain = String.fromCharCode(...domainCodes)
  return `${user}@${domain}`
}

export function safeSectionId(id, allowedIds) {
  if (typeof id !== 'string') return null
  const clean = id.replace(/^#/, '').trim()
  return allowedIds.includes(clean) ? clean : null
}
