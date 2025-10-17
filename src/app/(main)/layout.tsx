export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
      <main className="flex-1 p-4 sm:p-6">{children}</main>
  )
}
