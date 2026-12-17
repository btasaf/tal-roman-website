// Main navigation – the header splits it around the logo: `right` sits to the logo's right (RTL start).
export const NAV_RIGHT = [
  { href: '/', label: 'בית' },
  { href: '/sexacademy', label: 'SexAcademy' },
  { href: '/articles', label: 'סקסיפדיה' },
  { href: '/media', label: 'בפריים טיים' },
]
export const NAV_LEFT = [
  { href: '/communities', label: 'קהילות מתחברים ומתחברות' },
  { href: '/about', label: 'על טל רומן' },
  { href: '/contact', label: 'צרו קשר' },
]
export const NAV_ALL = [...NAV_RIGHT, ...NAV_LEFT]

// where "a special gift from me" leads – the gift section on the home page, which opens the quiz
export const GIFT_ANCHOR = '/#gift'
export const QUIZ_HREF = '/quiz'
