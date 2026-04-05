"use client";
export default function BottomNav() {
  const icons = ["🏠", "ℹ️", "💻", "📝", "🎵", "📧", "📄"]; 

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around p-4 bg-white shadow md:hidden">
      {icons.map((icon, i) => (
        <a key={i} href={`#${["home","about","projects","blog","music","contact","cv"][i]}`}>
          {icon}
        </a>
      ))}
    </nav>
  );
}