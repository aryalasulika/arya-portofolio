export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const siteConfig = {
  name: "Arya.dev",
  title: "Arya | Full-Stack Developer",
  role: "Full-Stack Developer",
  status: "Available for new projects",
  location: "Indonesia",
  email: "aryalasulika28@gmail.com",
  github: "https://github.com/aryalasulika",
  linkedin: "https://www.linkedin.com/in/arya-apriansyah-lasulika-957449205",
};
