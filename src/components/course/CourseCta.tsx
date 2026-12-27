import Btn from '@/components/site/Btn'
import BuyCourseButton from './BuyCourseButton'

interface Props {
  ctaUrl?: string
  ctaButtonLabel?: string
  slug: string
  variant?: '' | 'red' | 'copper'
  className?: string
  arrow?: boolean
}

// Buy button when the course has a purchase/landing URL, otherwise a jump to the contact form.
export default function CourseCta({ ctaUrl, ctaButtonLabel, slug, variant = 'red', className, arrow = true }: Props) {
  if (ctaUrl) return <BuyCourseButton href={ctaUrl} label={ctaButtonLabel} slug={slug} variant={variant} className={className} arrow={arrow} />
  return (
    <Btn href="#contact" variant={variant} className={className} arrow={arrow}>
      אשמח לקבל פרטים נוספים
    </Btn>
  )
}
