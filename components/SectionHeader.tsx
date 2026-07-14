export default function SectionHeader({ title, description }: { title: string; description?: string }) {
  return <div className="mb-10"><h2 className="text-3xl font-semibold tracking-tight">{title}</h2>{description && <p className="mt-3 opacity-70">{description}</p>}</div>;
}
