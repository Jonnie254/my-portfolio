import Sidebar from "../components/Sidebar";
import BottomNav from "../components/BottomNav";
import Section from "../components/Section";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black font-sans">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 flex flex-col">
        <Section id="home" title="Home" />
        <Section id="about" title="About" />
        <Section id="projects" title="Projects" />
        <Section id="blog" title="Blog" />
        <Section id="music" title="Music" />
        <Section id="contact" title="Contact" />
        <Section id="cv" title="My CV" />
      </main>

      {/* Mobile bottom nav */}
      <BottomNav />
    </div>
  );
}