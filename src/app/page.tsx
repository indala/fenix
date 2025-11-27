import { redirect } from 'next/navigation'

export default function HomePage() {
  // Server-side redirect to the login page
  redirect('/login')
}
