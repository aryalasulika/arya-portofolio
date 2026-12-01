export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
  technologies: string[];
  featured: boolean;
  status: string;
  repositoryUrl?: string;
  liveUrl?: string;
}

export const projectsData: Project[] = [
  {
    slug: "mfp-academy-portal",
    title: "MFP Academy — Future Football Educare",
    category: "Sports Academy • Web Platform",
    tagline: "Academy information portal and training management system",
    description:
      "A full-stack Laravel web platform built for Future Football Educare (MFP Academy), uniting a public academy portal for training schedules, age-group teams, news/events, gallery, and merchandise with a dedicated admin management dashboard.",
    problem:
      "Managing age-group training schedules, session evaluation reports, event updates, gallery media, and academy inquiries manually made coordination across admins, coaches, players, and visitors fragmented.",
    solution:
      "Built a Laravel 11 web application featuring searchable and paginated training schedules, age-group team rosters, slug-based event pages, merchandise catalog, and an authenticated admin dashboard for schedules, training reports, users, and inbox messages.",
    role: "Full-Stack Developer (Laravel Architecture, Database Migrations, Blade UI)",
    technologies: [
      "PHP",
      "Laravel 11",
      "Blade",
      "Bootstrap",
      "SQLite",
      "Vite",
    ],
    featured: true,
    status: "Capstone Project",
    // Note: Git remote found locally at https://github.com/aryalasulika/mfp-academy — add repositoryUrl once confirmed publicly accessible
  },
  {
    slug: "bluesea-lounge-pos",
    title: "Bluesea Lounge POS & Inventory",
    category: "F&B • Point of Sale",
    tagline: "High-speed order taking and stock control for lounge operations",
    description:
      "A tailored web-based POS system designed for lounge and hospitality management, providing fast table-side ordering, invoice generation, and real-time inventory tracking.",
    problem:
      "Peak-hour paper ticketing resulted in order delivery delays, untracked inventory spoilage, and hours spent on manual daily cashier balancing.",
    solution:
      "Built a snappy, responsive web POS interface with table mapping, split-bill processing, instant receipt printing support, and automated daily shift reporting.",
    role: "Full-Stack Developer (Frontend Architecture & Backend Services)",
    technologies: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
    featured: true,
    status: "Completed / Internal System",
  },
  {
    slug: "hr-presensi-portal",
    title: "Sistem Presensi & SDM (HR Attendance Portal)",
    category: "Enterprise • Human Resources",
    tagline: "Geolocation attendance verification and employee management",
    description:
      "A reliable employee attendance and human resource web application supporting multi-branch staff with geofenced check-in, leave requests, and payroll-ready data generation.",
    problem:
      "Dispersed team members made standard biometric devices impractical, creating bottlenecks in tracking work shifts and consolidating attendance records.",
    solution:
      "Architected a mobile-responsive web portal with GPS coordinates validation, shift schedules, structured multi-tier approval workflows, and automated attendance recaps.",
    role: "Full-Stack Developer (Laravel Architecture, Database Design & UI)",
    technologies: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "REST API"],
    featured: true,
    status: "Completed / Enterprise Portal",
  },
];
