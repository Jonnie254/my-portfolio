"use client";
interface SectionProps {
  id: string;
  title: string;
  children?: React.ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="min-h-screen p-8 flex flex-col justify-center">
      <h2 className="text-4xl font-bold mb-4">{title}</h2>
      {children || <p>Content coming soon...</p>}
    </section>
  );
}