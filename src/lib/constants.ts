export const SOURCE_LABELS: Record<string, string> = {
  ynet: 'ynet',
  mako: 'מאקו',
  walla: 'וואלה',
  channel12: 'ערוץ 12',
  sexapil: 'סקסאפיל',
  et: 'מגזין את',
  other: 'אחר',
}

export const MEDIA_TYPE_LABELS: Record<string, string> = {
  article: 'לקריאה',
  video: 'לצפייה',
  podcast: 'להאזנה',
  interview: 'לצפייה',
}


export const COURSE_TYPE_LABELS: Record<string, string> = {
  digital: 'דיגיטלי',
  workshop: 'סדנה',
  personal: 'אישי',
}


export const SOCIAL_LINKS = [
  { href: 'https://wa.me/+972586540744', label: 'WhatsApp', icon: 'whatsapp' },
  { href: 'https://www.tiktok.com/discover/Tal-roman?lang=en', label: 'TikTok', icon: 'tiktok' },
  { href: 'https://www.instagram.com/talroman/', label: 'Instagram', icon: 'instagram' },
  { href: 'https://www.facebook.com/tal.roman', label: 'Facebook', icon: 'facebook' },
] as const
