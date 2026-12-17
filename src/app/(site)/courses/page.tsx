import { permanentRedirect } from 'next/navigation'

// The course catalogue moved to /sexacademy (redesign 2027). /courses/[slug] pages stay.
export default function CoursesPage() {
  permanentRedirect('/sexacademy')
}
