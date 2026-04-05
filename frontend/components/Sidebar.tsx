"use client";

import Image from "next/image";
import {
  EnvelopeIcon as MailIcon,
  PhoneIcon,
  FolderIcon,
  BookOpenIcon,
  HomeIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 p-6 bg-background h-screen sticky top-0 text-foreground">
      {/* Profile Section */}
      <div className="flex items-center mb-8 gap-4">
        {/* Profile Image */}
        <div className="w-24 h-24 rounded-full overflow-hidden shrink-0">
          <Image
            src="/profile.jpeg"
            alt="Profile"
            width={96}
            height={96}
            loading="eager"
          />
        </div>

        {/* Name, Role, and Badge */}
        <div className="flex flex-col">
          <h1 className="text-xl font-semibold">John Kamanu</h1>
          <p className="text-sm text-muted mb-1">Software Developer</p>
          <span className="px-3 py-1 text-xs font-medium text-white bg-green-500 rounded-full w-max">
            Available to Work
          </span>
        </div>
      </div>

      {/* Main Links */}
      <nav className="flex flex-col gap-3">
        {[
          { href: "#home", icon: HomeIcon, label: "Home" },
          { href: "#timeline", icon: FolderIcon, label: "Timeline" },
          { href: "#about", icon: UserIcon, label: "About" },
          { href: "#projects", icon: FolderIcon, label: "Projects" },
          { href: "#blog", icon: BookOpenIcon, label: "Blog" },
        ].map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="flex items-center gap-2 text-lg capitalize text-foreground/90 hover:text-primary transition-colors duration-200"
          >
            <link.icon className="w-5 h-5" />
            {link.label}
          </a>
        ))}
      </nav>

      {/* Resources Section */}
      <div className="mt-8">
        <h2 className="uppercase text-sm font-semibold text-muted mb-2">
          Resources
        </h2>
        <nav className="flex flex-col gap-2">
          {[
            { href: "#info-diet", icon: BookOpenIcon, label: "Info Diet" },
            { href: "#bucket-list", icon: FolderIcon, label: "Bucket List" },
            { href: "#my-cv", icon: BookOpenIcon, label: "My CV" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 capitalize text-foreground/90 hover:text-primary transition-colors duration-200"
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Contact Section */}
      <div className="mt-8">
        <h2 className="uppercase text-sm font-semibold text-muted mb-2">
          Contact
        </h2>
        <nav className="flex flex-col gap-2">
          <a
            href="mailto:youremail@example.com"
            className="flex items-center gap-2 capitalize text-foreground/90 hover:text-primary transition-colors duration-200"
          >
            <MailIcon className="w-5 h-5" />
            Shoot me a mail
          </a>
          <a
            href="#call"
            className="flex items-center gap-2 capitalize text-foreground/90 hover:text-primary transition-colors duration-200"
          >
            <PhoneIcon className="w-5 h-5" />
            Hop on a Call
          </a>
        </nav>
      </div>
    </aside>
  );
}