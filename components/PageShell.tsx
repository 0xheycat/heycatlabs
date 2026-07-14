export default function PageShell({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen overflow-hidden">{children}</main>;
}
