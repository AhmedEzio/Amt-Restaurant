export const metadata = {
  title: 'Sanity Studio',
  description: 'Manage restaurant content',
}

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}