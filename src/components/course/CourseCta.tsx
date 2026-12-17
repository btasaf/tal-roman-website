import Btn from '@/components/site/Btn'
import BuyCourseButton from './BuyCourseButton'

interface Props {
  ctaUrl?: string
  ctaButtonLabel?: string
  slug: string
  variant?: '' | 'red' | 'copper'
  className?: string
}

// Buy button when the course has a purchase/landing URL, otherwise a jump to the contact form.
export default function CourseCta({ ctaUrl, ctaButtonLabel, slug, variant = 'red', className }: Props) {
  if (ctaUrl) return <BuyCourseButton href={ctaUrl} label={ctaButtonLabel} slug={slug} variant={variant} className={className} />
  return (
    <Btn href="#contact" variant={variant} className={className}>
      אשמח לקבל פרטים נוספים
    </Btn>
  )
}
