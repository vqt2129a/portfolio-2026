import type { Language } from "../hooks/useLanguage";
import type { Section } from "./landing";

export const CONTACT_INFO = {
  email: "voquangthanh2004@gmail.com",
  phoneRaw: "0363276943",
  phoneIntlRaw: "+84363276943",
  phoneDisplayEn: "+84 363 276 943",
  phoneDisplayVi: "0363 276 943",
  zaloUrl: "https://zalo.me/0363276943",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&to=voquangthanh2004@gmail.com",
  githubUrl: "https://github.com/vqt2129a",
  cvUrl: "/Quang_Thanh_CV(FullStack).pdf",
} as const;

export interface TimelineEntry {
  period: string;
  company: string;
  role: string;
  link?: string;
  tech: string[];
  summary: string;
  projects: { name: string; desc: string }[];
}

export interface ProjectTranslationItem {
  id:
    | "chess"
    | "rbac"
    | "aiSql"
    | "portfolio"
    | "admin"
    | "ecommerce"
    | "dictionary";
  name: string;
  tagline: string;
  tech: string[];
  github: string;
  demo?: string;
  fullDescription: string;
}

export interface TranslationContent {
  nav: {
    sections: Record<Section, string>;
    contact: string;
    scroll: string;
    switchThemeToLight: string;
    switchThemeToDark: string;
  };
  hero: {
    name: string;
    roles: string[];
    tagline: string;
    cards: {
      locationLabel: string;
      locationValue: string;
      phoneLabel: string;
      phoneDisplay: string;
      phoneCopyValue: string;
      emailLabel: string;
      copyHint: string;
      copiedLabel: string;
    };
  };
  contactModal: {
    badge: string;
    title: string;
    subtitle: string;
    locationLabel: string;
    locationValue: string;
    phoneLabel: string;
    emailLabel: string;
    copyBtn: string;
    copiedBtn: string;
    openZalo: string;
    sendEmail: string;
    downloadCv: string;
  };
  about: {
    label: string;
    headingLine1: string;
    headingHighlight: string;
    copy: string;
    highlights: { value: string; label: string }[];
    downloadCv: string;
    github: string;
    focusedTitle: string;
    focusItems: string[];
    stackTitle: string;
  };
  experience: {
    label: string;
    headingPrefix: string;
    headingHighlight: string;
    timeline: TimelineEntry[];
  };
  projects: {
    label: string;
    headingPrefix: string;
    headingHighlight: string;
    viewDetails: string;
    repository: string;
    livePreview: string;
    items: ProjectTranslationItem[];
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      sections: {
        home: "Home",
        about: "About",
        experience: "Experience",
        project: "Projects",
      },
      contact: "Contact",
      scroll: "Scroll",
      switchThemeToLight: "Switch to Light Mode",
      switchThemeToDark: "Switch to Dark Mode",
    },
    hero: {
      name: "Vo Quang Thanh",
      roles: ["Full Stack Developer", "React / Node.js / .NET", "Problem Solver"],
      tagline:
        "Crafting modern web experiences with clean code & sharp design.",
      cards: {
        locationLabel: "LOCATION & AVAILABILITY",
        locationValue: "Ho Chi Minh City · Available",
        phoneLabel: "PHONE / ZALO / WHATSAPP",
        phoneDisplay: CONTACT_INFO.phoneDisplayEn,
        phoneCopyValue: CONTACT_INFO.phoneIntlRaw,
        emailLabel: "DIRECT EMAIL",
        copyHint: "Click to copy",
        copiedLabel: "Copied",
      },
    },
    contactModal: {
      badge: "Quick Contact",
      title: "Save or Reach Out",
      subtitle:
        "Copy my contact details in one click for your records, or connect directly anytime.",
      locationLabel: "LOCATION & AVAILABILITY",
      locationValue: "Ho Chi Minh City, Vietnam (On-site / Remote)",
      phoneLabel: "PHONE / ZALO / WHATSAPP",
      emailLabel: "DIRECT EMAIL",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      openZalo: "Chat via Zalo",
      sendEmail: "Compose Email",
      downloadCv: "Download CV",
    },
    about: {
      label: "About me",
      headingLine1: "Full-stack developer",
      headingHighlight: "with product mindset.",
      copy: "I build modern web experiences that are fast, clean, and easy to scale. I care about details in both code quality and visual polish, so products feel reliable from backend to interface.",
      highlights: [
        { value: "1+ Year", label: "Experience" },
        { value: "5+", label: "Projects" },
        { value: "5+", label: "Technologies" },
      ],
      downloadCv: "Download CV",
      github: "GitHub",
      focusedTitle: "Now focused on",
      focusItems: [
        "Building responsive and performant products",
        "Designing clean APIs and maintainable codebases",
        "Turning business goals into smooth user journeys",
      ],
      stackTitle: "Tech stack",
    },
    experience: {
      label: "Experience",
      headingPrefix: "Work ",
      headingHighlight: "journey.",
      timeline: [
        {
          period: "06/2026 - Present",
          company: "MID Viet Nam Company Limited",
          role: "Full-stack Developer (Contractor)",
          tech: [
            "Node.js 22",
            "TypeScript",
            "React 18",
            "UmiJS Max",
            "Ant Design 5",
            "MySQL",
            "Redis",
            "BullMQ",
            "TSyringe",
            "DDD",
          ],
          summary:
            "Architected and built an end-to-end full-stack operations platform (Insight Center) with 175 REST endpoints, 47 MySQL tables, and ~38 screens under DDD/Clean Architecture.",
          projects: [
            {
              name: "Insight Center – Enterprise Operations Platform",
              desc: "Engineered hierarchical RBAC (org-tree scoping, SingleFlight cache, Transactional Outbox), geofenced attendance (Ray-casting polygon, IP fallback, FOR UPDATE row locks), and an immutable audit trail (AES-256-GCM encryption & SHA-256 hash chain) with AntV X6 org charts and permission-gated UIs, ensuring sub-500ms API p95 latency and zero data tampering.",
            },
            {
              name: "Automated Payroll, QA Scoring & Alert Engines",
              desc: "Replaced manual spreadsheets by building an interactive @dnd-kit Kanban board and a 7-status task state machine featuring QA gates, bug-reopen penalties, and optimistic locking. Developed deterministic domain services for statutory payroll computation (prorated salary, OT, capped insurance deductions, and task-score bonuses) across a row-locked approval flow with append-only adjustment ledgers and ExcelJS exports. Built an idempotent alert engine using MySQL unique generated columns (open_key) and batch sweep crons, eliminating duplicate alerts and payroll discrepancies.",
            },
          ],
        },
        {
          period: "06/2026 - 07/2026",
          company: "Freelance — Driving School Web Portal",
          role: "Full-stack Developer",
          link: "https://daotaolaixehiepthanh.vn",
          tech: [
            "ASP.NET Core 9",
            "React 18",
            "Node.js",
            "Prisma ORM",
            "SQL Server",
            "Tailwind CSS",
          ],
          summary:
            "Built an end-to-end web system comprising an SEO-friendly public landing portal (.NET 9 MVC), an Admin SPA Dashboard (ReactJS, Vite), and a centralized Backend API (Node.js, Prisma, SQL Server).",
          projects: [
            {
              name: "Single Page Admin Dashboard",
              desc: "Developed a responsive SPA Admin Dashboard using React 18, Vite, and Tailwind CSS, integrating rich-text editors to manage course offerings, news articles, instructor profiles, and dynamic banners.",
            },
            {
              name: "Client-side Navigation & Auth",
              desc: "Configured client-side navigation with React Router v7 and centralized Axios interceptors to manage JWT authentication flow, token storage, and secure, role-based route protection.",
            },
            {
              name: "RESTful API & Database Schema",
              desc: "Designed and implemented the RESTful API & database schema on SQL Server using Prisma ORM, implementing soft deletes, transaction validation logic, and password hashing with Bcryptjs.",
            },
            {
              name: "SEO Public Portal (.NET 9 MVC)",
              desc: "Architected server-side rendered public pages using ASP.NET Core 9 MVC, connecting to the Node.js API via HttpClient and implementing custom Action Filters, slug-based routing, and dynamic Open Graph/Meta tags.",
            },
          ],
        },
        {
          period: "10/2025 - 05/2026",
          company: "ITECCOM Technology Company Limited",
          role: "Fresher Full-stack Developer",
          tech: [
            "ASP.NET Core 8",
            "ASP.NET MVC 5",
            "SQL Server",
            "JavaScript",
            "REST API",
          ],
          summary:
            "Designed and implemented enterprise digital signature platforms and scalable CRM systems.",
          projects: [
            {
              name: "Digital Signature Platform",
              desc: "Designed .NET-based digital contract signing supporting single/bulk operations. Developed end-to-end lifecycle management (signer config, PDF mapping, dynamic USB Token/image signatures), optimizing SQL Server schemas to reduce manual processing by 40% and improve reliability under high loads.",
            },
            {
              name: "CRM Saigontourist",
              desc: "Enhanced enterprise CRM for loyalty programs and member cards. Engineered backend services to extract and synchronize near real-time transaction data from the Data Warehouse (DW), reducing data latency and improving consistency across concurrent workloads.",
            },
            {
              name: "BMWindows Portal",
              desc: "App Launcher portal & Admin CMS with dynamic resource management (icons, URLs, statuses).",
            },
          ],
        },
        {
          period: "08/2025 - 10/2025",
          company: "Computing Community and Technology Corporation",
          role: "Intern Full-stack Developer",
          tech: ["ReactJS", "ASP.NET Core", "SQL Server", "JWT", "RESTful API"],
          summary:
            "First professional experience building a full-stack admin system end-to-end.",
          projects: [
            {
              name: "Admin Web Application",
              desc: "Full-stack CMS with React + ASP.NET — JWT auth, article & account management with pagination & filtering",
            },
          ],
        },
      ],
    },
    projects: {
      label: "Projects",
      headingPrefix: "My ",
      headingHighlight: "projects.",
      viewDetails: "View Details",
      repository: "Repository",
      livePreview: "Live Preview",
      items: [
        {
          id: "chess",
          name: "Xiangqi – Chinese Chess",
          tagline:
            "Android chess game with an alpha-beta AI, offline-first storage & Firebase cloud sync, built with Clean Architecture and DDD",
          tech: ["Kotlin", "Jetpack Compose", "Coroutines", "Room", "Firebase"],
          github: "https://github.com/vqt2129a/xiangqi",
          fullDescription:
            "Designed and developed an Android Chinese Chess game supporting play against the computer (3 difficulty levels) and two-player mode on one device. Structured the app with Clean Architecture and Domain-Driven Design across 6 Gradle modules: a pure-Kotlin domain (Game aggregate, move rules, check and draw detection, domain events) and Android-independent use cases, with an MVVM presentation layer built on Jetpack Compose, ViewModel and StateFlow. Built a game AI using alpha-beta search with PVS, iterative deepening, a Zobrist transposition table and quiescence search, running on cancellable background coroutines and reaching depth 7 within 3 seconds. Verified the move rules with perft tests against reference values. Implemented offline-first persistence with Room and added Firebase through decorators without touching the domain: FCM push notifications with deep links, anonymous and Google sign-in via Credential Manager with account linking, Firestore cloud sync secured by Security Rules, Crashlytics and Performance Monitoring. Covered domain rules, use cases and ViewModels with 59 unit tests.",
        },
        {
          id: "rbac",
          name: "Enterprise RBAC Case Study",
          tagline:
            "High-concurrency enterprise authorization engine with org-tree resolution, dual-layer Redis cache & reliable Transactional Outbox",
          tech: [
            "Node.js 22",
            "TypeScript",
            "MySQL 8",
            "Redis 7",
            "BullMQ",
            "Vitest",
            "Docker",
          ],
          github: "https://github.com/vqt2129a/RBAC-Case-Study",
          fullDescription:
            "Architected and engineered an end-to-end enterprise authorization case study solving complex hierarchical access control across multi-level organizational trees (including concurrent appointments). Utilized MySQL recursive Common Table Expressions (CTEs) and DAG cycle-detection algorithms to dynamically resolve hierarchical data scopes (ALL, ORG, OWN) into parameterized SQL predicates. Designed a high-performance dual-tier caching strategy with Redis MGET by decoupling org subtrees from user auth contexts, slashing authorization latency from 14.2ms to <0.8ms (18x improvement, ~4,500 RPS). Engineered an in-memory SingleFlight mechanism to collapse concurrent cache misses and prevent database stampedes during cold starts. Modeled a 3-tier active cache invalidation pipeline (Synchronous DEL → BullMQ async retry queue → Periodic Reconciler) paired with the Transactional Outbox pattern, guaranteeing zero-loss cache evictions across multi-level role inheritance chains with zero stale-read vulnerabilities.",
        },
        {
          id: "aiSql",
          name: "AI Text-to-SQL",
          tagline:
            "Natural language to SQL conversion system powered by LLM, enabling data querying without writing SQL",
          tech: ["React", "Python", "FastAPI", "PostgreSQL", "Docker"],
          github: "https://github.com/vqt2129a/AI-TextToSQL",
          demo: "https://ai-texttosql.onrender.com/",
          fullDescription:
            "Designed and developed an AI-powered Text-to-SQL service that converts natural language into SQL queries, enabling users to query databases without writing SQL. Built backend APIs using Python and FastAPI, processing user input and returning generated SQL along with query results. Integrated external LLM APIs with prompt engineering techniques to generate accurate SQL statements based on database schema. Executed queries on PostgreSQL and processed results in real-time. Containerized the application using Docker for consistent deployment and environment isolation. Designed with a modular architecture (API, service, data layers) to support future scalability and extension into a full data querying system. Reduced complexity of database querying by enabling natural language input for non-technical users. Improved data accessibility through an intuitive Text-to-SQL interface.",
        },
        {
          id: "portfolio",
          name: "Portfolio Website",
          tagline:
            "Modern one-page portfolio with React Three Fiber particle background, section-based navigation & responsive design",
          tech: ["React", "TypeScript", "Three.js", "Vite"],
          github: "https://github.com/vqt2129a/portfolio-2026",
          demo: "#",
          fullDescription:
            "Developed a modern one-page portfolio website using React, TypeScript, and Vite, showcasing projects, experience, and personal branding through a structured landing-page layout. Implemented custom section-based navigation with smooth transitions across Hero, About, Experience, and Projects sections. Built an interactive visual experience using React Three Fiber and Three.js, including a custom animated particle network background to enhance UI appeal. Styled the application with Tailwind CSS v4 and developed reusable components such as branded logo elements and landing-page sections for maintainability. Enhanced user experience through lightweight frontend optimizations such as lazy-loaded 3D scenes, typed text animation, and responsive one-page navigation design.",
        },
        {
          id: "admin",
          name: "Admin Web App",
          tagline:
            "Fullstack admin application with JWT authentication, article management & RESTful API integration",
          tech: ["React", "ASP.NET Core", "SQL Server", "JWT"],
          github: "https://github.com/vqt2129a/adminwebapp-react-aspnet",
          fullDescription:
            "Developed key features of a fullstack admin web application using ReactJS and ASP.NET Web API, focusing on article management and authentication. Implemented JWT-based authentication to secure user login and protect API endpoints. Designed and developed CRUD operations for article management, including creating, updating, deleting, and retrieving articles. Built responsive frontend components with React for form handling, data presentation, and user interactions, and integrated them with backend services via RESTful APIs.",
        },
        {
          id: "ecommerce",
          name: "TechStore E-Commerce",
          tagline:
            "End-to-end e-commerce web application with product catalog, shopping cart, order processing & role-based authorization",
          tech: ["ASP.NET MVC", "C#", "SQL Server", "EF Core"],
          github: "https://github.com/vqt2129a/techstore-aspnetmvc-ecommerce",
          fullDescription:
            "Designed and developed an end-to-end e-commerce web application using ASP.NET MVC and C#, covering the complete shopping workflow from product browsing to order processing. Implemented core features including product catalog management, shopping cart functionality, and order processing. Built backend logic using Entity Framework for efficient database interaction and data persistence. Developed dynamic server-rendered UI using Razor, handling user interactions and data presentation. Implemented user authentication and role-based authorization to ensure secure access for customers and administrators. Applied the MVC architecture to structure the application, ensuring clear separation of concerns and maintainability.",
        },
        {
          id: "dictionary",
          name: "EVDict",
          tagline:
            "Dictionary application with Android client & backend API for real-time word search and retrieval",
          tech: ["Kotlin", "Android", "REST API"],
          github: "https://github.com/vqt2129a/evdict-android-api",
          fullDescription:
            "Designed and developed a dictionary application consisting of an Android client and a backend API, enabling users to search and retrieve word meanings efficiently. Built the Android application to handle user input, display search results, and communicate with backend services. Developed RESTful APIs to process search requests and return dictionary data. Implemented client–server communication between the Android app and backend using HTTP APIs, ensuring real-time data retrieval and smooth user experience. Structured the backend to handle query processing and data management effectively.",
        },
      ],
    },
  },
  vi: {
    nav: {
      sections: {
        home: "Trang chủ",
        about: "Giới thiệu",
        experience: "Kinh nghiệm",
        project: "Dự án",
      },
      contact: "Liên hệ",
      scroll: "Cuộn xuống",
      switchThemeToLight: "Chuyển sang giao diện Sáng",
      switchThemeToDark: "Chuyển sang giao diện Tối",
    },
    hero: {
      name: "Võ Quang Thành",
      roles: [
        "Lập trình viên Full-Stack",
        "React / Node.js / .NET",
        "Tư duy Sản phẩm",
      ],
      tagline:
        "Kiến tạo ứng dụng web hiện đại với kiến trúc sạch, hiệu năng cao và giao diện chỉn chu.",
      cards: {
        locationLabel: "ĐỊA ĐIỂM & LÀM VIỆC",
        locationValue: "TP. Hồ Chí Minh · Sẵn sàng",
        phoneLabel: "ĐIỆN THOẠI / ZALO",
        phoneDisplay: CONTACT_INFO.phoneDisplayVi,
        phoneCopyValue: CONTACT_INFO.phoneRaw,
        emailLabel: "EMAIL TRỰC TIẾP",
        copyHint: "Bấm để sao chép",
        copiedLabel: "Đã chép",
      },
    },
    contactModal: {
      badge: "Thông tin liên hệ",
      title: "Lưu thông tin & Kết nối",
      subtitle:
        "Sao chép nhanh số điện thoại / email chỉ với 1 chạm để lưu lại, hoặc liên hệ trực tiếp khi cần.",
      locationLabel: "ĐỊA ĐIỂM & LÀM VIỆC",
      locationValue: "TP. Hồ Chí Minh, Việt Nam (On-site / Remote)",
      phoneLabel: "ĐIỆN THOẠI / ZALO",
      emailLabel: "EMAIL TRỰC TIẾP",
      copyBtn: "Sao chép",
      copiedBtn: "Đã chép",
      openZalo: "Nhắn qua Zalo",
      sendEmail: "Gửi Email",
      downloadCv: "Tải CV (PDF)",
    },
    about: {
      label: "Giới thiệu",
      headingLine1: "Lập trình viên Full-stack",
      headingHighlight: "với tư duy sản phẩm.",
      copy: "Tôi xây dựng các hệ thống web hiện đại, tốc độ cao, mã nguồn sạch và dễ mở rộng. Chú trọng tỉ mỉ từ kiến trúc backend đến độ hoàn thiện giao diện nhằm mang lại sản phẩm ổn định và mượt mà nhất.",
      highlights: [
        { value: "1+ Năm", label: "Kinh nghiệm" },
        { value: "5+", label: "Dự án thực tế" },
        { value: "5+", label: "Công nghệ cốt lõi" },
      ],
      downloadCv: "Tải CV",
      github: "GitHub",
      focusedTitle: "Trọng tâm hiện tại",
      focusItems: [
        "Xây dựng sản phẩm phản hồi nhanh, tối ưu hiệu năng thực tế",
        "Thiết kế API chuẩn mực và kiến trúc mã nguồn dễ bảo trì",
        "Chuyển hóa bài toán nghiệp vụ thành hành trình người dùng mượt mà",
      ],
      stackTitle: "Công nghệ sử dụng",
    },
    experience: {
      label: "Kinh nghiệm",
      headingPrefix: "Hành trình ",
      headingHighlight: "làm việc.",
      timeline: [
        {
          period: "06/2026 - Hiện tại",
          company: "Công ty TNHH MID Việt Nam",
          role: "Lập trình viên Full-stack (Contractor)",
          tech: [
            "Node.js 22",
            "TypeScript",
            "React 18",
            "UmiJS Max",
            "Ant Design 5",
            "MySQL",
            "Redis",
            "BullMQ",
            "TSyringe",
            "DDD",
          ],
          summary:
            "Thiết kế kiến trúc và phát triển nền tảng vận hành doanh nghiệp toàn diện (Insight Center) với 175 REST endpoints, 47 bảng MySQL và ~38 màn hình theo mô hình DDD / Clean Architecture.",
          projects: [
            {
              name: "Insight Center – Nền tảng Vận hành Doanh nghiệp",
              desc: "Xây dựng phân quyền RBAC đa cấp theo sơ đồ tổ chức (SingleFlight cache, Transactional Outbox), chấm công khoanh vùng tọa độ GPS (thuật toán đa giác Ray-casting, dự phòng IP, khóa dòng FOR UPDATE) và nhật ký kiểm toán bất biến (mã hóa AES-256-GCM & chuỗi băm SHA-256) kết hợp sơ đồ tổ chức AntV X6, duy trì độ trễ API p95 dưới 500ms.",
            },
            {
              name: "Hệ thống Tính lương Tự động, Chấm điểm QA & Cảnh báo",
              desc: "Thay thế bảng tính thủ công bằng bảng Kanban kéo thả (@dnd-kit) cùng máy trạng thái 7 bước có cổng kiểm duyệt QA và khóa lạc quan (optimistic locking). Phát triển dịch vụ tính lương chuẩn luật định (lương theo công, OT, trần bảo hiểm, thưởng hiệu suất) với luồng phê duyệt khóa dòng, sổ cái bất biến và xuất báo cáo ExcelJS; xây dựng bộ cảnh báo idempotent loại bỏ hoàn toàn trùng lặp và sai lệch số liệu.",
            },
          ],
        },
        {
          period: "06/2026 - 07/2026",
          company: "Freelance — Cổng thông tin Đào tạo Lái xe",
          role: "Lập trình viên Full-stack",
          link: "https://daotaolaixehiepthanh.vn",
          tech: [
            "ASP.NET Core 9",
            "React 18",
            "Node.js",
            "Prisma ORM",
            "SQL Server",
            "Tailwind CSS",
          ],
          summary:
            "Phát triển trọn gói hệ thống web gồm cổng thông tin chuẩn SEO (.NET 9 MVC), trang quản trị SPA (ReactJS, Vite) và Backend API tập trung (Node.js, Prisma, SQL Server).",
          projects: [
            {
              name: "Trang quản trị SPA (Admin Dashboard)",
              desc: "Xây dựng giao diện quản trị phản hồi nhanh bằng React 18, Vite và Tailwind CSS, tích hợp trình soạn thảo văn bản phong phú để quản lý khóa học, tin tức, hồ sơ giảng viên và banner động.",
            },
            {
              name: "Điều hướng Client-side & Xác thực bảo mật",
              desc: "Cấu hình React Router v7 kết hợp Axios interceptors tập trung để quản lý luồng xác thực JWT, lưu trữ token và bảo vệ route theo phân quyền.",
            },
            {
              name: "RESTful API & Cơ sở dữ liệu",
              desc: "Thiết kế RESTful API và lược đồ SQL Server qua Prisma ORM, triển khai xóa mềm (soft delete), kiểm tra giao dịch và băm mật khẩu an toàn với Bcryptjs.",
            },
            {
              name: "Cổng thông tin chuẩn SEO (.NET 9 MVC)",
              desc: "Kiến trúc hệ thống trang render phía server bằng ASP.NET Core 9 MVC kết nối Node.js API qua HttpClient, tối ưu đường dẫn thân thiện (slug) và thẻ Open Graph / Meta động.",
            },
          ],
        },
        {
          period: "10/2025 - 05/2026",
          company: "Công ty TNHH Công nghệ ITECCOM",
          role: "Fresher Full-stack Developer",
          tech: [
            "ASP.NET Core 8",
            "ASP.NET MVC 5",
            "SQL Server",
            "JavaScript",
            "REST API",
          ],
          summary:
            "Thiết kế và triển khai nền tảng chữ ký số doanh nghiệp cùng hệ thống quản trị khách hàng (CRM) tải cao.",
          projects: [
            {
              name: "Nền tảng Ký số Doanh nghiệp",
              desc: "Phát triển hệ thống ký hợp đồng số trên nền .NET hỗ trợ ký đơn lẻ và hàng loạt. Xây dựng quy trình quản lý vòng đời tài liệu (cấu hình người ký, ánh xạ tọa độ PDF, ký qua USB Token / ảnh chữ ký), tối ưu truy vấn SQL Server giúp giảm 40% thời gian xử lý thủ công.",
            },
            {
              name: "Hệ thống CRM Saigontourist",
              desc: "Nâng cấp hệ thống CRM quản lý chương trình khách hàng thân thiết và thẻ hội viên. Phát triển dịch vụ backend trích xuất và đồng bộ dữ liệu giao dịch thời gian thực từ Data Warehouse (DW), giảm độ trễ và đảm bảo tính nhất quán dữ liệu ở tải đồng thời cao.",
            },
            {
              name: "Cổng thông tin BMWindows",
              desc: "Xây dựng cổng App Launcher tập trung và CMS quản trị danh mục tài nguyên động (biểu tượng, đường dẫn, trạng thái).",
            },
          ],
        },
        {
          period: "08/2025 - 10/2025",
          company: "Công ty Cổ phần Cộng đồng Tin học và Công nghệ",
          role: "Thực tập sinh Full-stack Developer",
          tech: ["ReactJS", "ASP.NET Core", "SQL Server", "JWT", "RESTful API"],
          summary:
            "Trải nghiệm thực tế đầu tiên xây dựng hoàn chỉnh hệ thống quản trị web full-stack từ đầu đến cuối.",
          projects: [
            {
              name: "Ứng dụng Web Quản trị (Admin CMS)",
              desc: "Hệ thống CMS full-stack với React + ASP.NET — xác thực JWT, quản lý bài viết và tài khoản tích hợp phân trang & bộ lọc tìm kiếm.",
            },
          ],
        },
      ],
    },
    projects: {
      label: "Dự án",
      headingPrefix: "Dự án ",
      headingHighlight: "tiêu biểu.",
      viewDetails: "Xem chi tiết",
      repository: "Mã nguồn",
      livePreview: "Xem bản chạy",
      items: [
        {
          id: "chess",
          name: "Xiangqi – Cờ Tướng Android",
          tagline:
            "Game Cờ Tướng Android tích hợp AI cắt tỉa alpha-beta, lưu trữ offline-first & đồng bộ đám mây Firebase theo Clean Architecture & DDD",
          tech: ["Kotlin", "Jetpack Compose", "Coroutines", "Room", "Firebase"],
          github: "https://github.com/vqt2129a/xiangqi",
          fullDescription:
            "Thiết kế và phát triển game Cờ Tướng trên Android hỗ trợ đấu với máy (3 mức độ khó) và đấu 2 người trên cùng thiết bị. Tổ chức mã nguồn theo Clean Architecture và Domain-Driven Design qua 6 module Gradle: tầng domain thuần Kotlin độc lập nền tảng và tầng giao diện MVVM dùng Jetpack Compose, ViewModel, StateFlow. Xây dựng AI cờ tướng sử dụng thuật toán tìm kiếm alpha-beta kết hợp PVS, lặp sâu dần (iterative deepening), bảng băm Zobrist và quiescence search chạy bất đồng bộ trên Coroutines đạt độ sâu 7 nước trong 3 giây. Lưu trữ offline-first bằng Room, tích hợp Firebase (FCM deep link, đăng nhập Google/ẩn danh qua Credential Manager, đồng bộ Firestore và Crashlytics), kiểm thử chặt chẽ với 59 unit test.",
        },
        {
          id: "rbac",
          name: "Enterprise RBAC Case Study",
          tagline:
            "Bộ máy phân quyền doanh nghiệp chịu tải cao với truy vấn cây tổ chức đệ quy, cache Redis 2 tầng & Transactional Outbox",
          tech: [
            "Node.js 22",
            "TypeScript",
            "MySQL 8",
            "Redis 7",
            "BullMQ",
            "Vitest",
            "Docker",
          ],
          github: "https://github.com/vqt2129a/RBAC-Case-Study",
          fullDescription:
            "Thiết kế và hiện thực hóa bộ máy phân quyền doanh nghiệp giải quyết bài toán kiểm soát truy cập đa cấp trên cây tổ chức phức tạp (hỗ trợ kiêm nhiệm nhiều phòng ban). Sử dụng MySQL Recursive CTEs và thuật toán phát hiện chu trình DAG để biên dịch động phạm vi dữ liệu (ALL, ORG, OWN) thành điều kiện SQL tham số hóa. Thiết kế chiến lược cache 2 tầng với Redis MGET tách rời nhánh tổ chức khỏi ngữ cảnh người dùng, giảm độ trễ phân quyền từ 14.2ms xuống <0.8ms (nhanh hơn 18 lần, đạt ~4.500 RPS). Tích hợp cơ chế SingleFlight chống sập DB khi cold-start cùng pipeline thu hồi cache 3 lớp kết hợp Transactional Outbox đảm bảo không bao giờ đọc nhầm quyền cũ.",
        },
        {
          id: "aiSql",
          name: "AI Text-to-SQL",
          tagline:
            "Hệ thống chuyển đổi ngôn ngữ tự nhiên sang truy vấn SQL ứng dụng LLM, giúp khai thác dữ liệu không cần viết lệnh SQL",
          tech: ["React", "Python", "FastAPI", "PostgreSQL", "Docker"],
          github: "https://github.com/vqt2129a/AI-TextToSQL",
          demo: "https://ai-texttosql.onrender.com/",
          fullDescription:
            "Xây dựng dịch vụ Text-to-SQL tích hợp trí tuệ nhân tạo giúp chuyển đổi câu hỏi ngôn ngữ tự nhiên thành câu lệnh SQL chuẩn xác và thực thi trực tiếp trên PostgreSQL. Phát triển Backend API bằng Python và FastAPI, áp dụng kỹ thuật tối ưu prompt bám sát lược đồ cơ sở dữ liệu để sinh truy vấn an toàn và trả kết quả theo thời gian thực. Đóng gói toàn bộ hệ thống bằng Docker theo kiến trúc phân tầng rõ ràng (API, Service, Data), giúp người dùng không chuyên kỹ thuật dễ dàng tra cứu dữ liệu.",
        },
        {
          id: "portfolio",
          name: "Portfolio Website",
          tagline:
            "Website hồ sơ cá nhân one-page với đồ họa hạt 3D React Three Fiber, giao diện Sáng/Tối và hỗ trợ song ngữ Anh - Việt",
          tech: ["React", "TypeScript", "Three.js", "Vite"],
          github: "https://github.com/vqt2129a/portfolio-2026",
          demo: "#",
          fullDescription:
            "Phát triển website portfolio one-page hiện đại bằng React 19, TypeScript và Vite nhằm giới thiệu kinh nghiệm, dự án và dấu ấn cá nhân. Xây dựng cơ chế điều hướng chuyển trang mượt mà giữa các phân khu, kết hợp không gian hạt 3D tương tác bằng React Three Fiber / Three.js (tải lười tối ưu hiệu năng), hỗ trợ chuyển đổi giao diện Tối / Sáng (Dark / Light Mode), song ngữ Anh / Việt và thẻ lưu nhanh thông tin liên hệ chỉ với 1 cú nhấp chuột.",
        },
        {
          id: "admin",
          name: "Admin Web App",
          tagline:
            "Ứng dụng quản trị full-stack tích hợp xác thực JWT, quản lý bài viết và kết nối RESTful API",
          tech: ["React", "ASP.NET Core", "SQL Server", "JWT"],
          github: "https://github.com/vqt2129a/adminwebapp-react-aspnet",
          fullDescription:
            "Phát triển các phân hệ cốt lõi của ứng dụng quản trị nội dung full-stack sử dụng ReactJS và ASP.NET Web API. Triển khai xác thực và bảo vệ endpoint bằng JWT, xây dựng đầy đủ nghiệp vụ CRUD bài viết, phân trang và xử lý biểu mẫu phản hồi nhanh kết nối đồng bộ qua RESTful API.",
        },
        {
          id: "ecommerce",
          name: "TechStore E-Commerce",
          tagline:
            "Website thương mại điện tử hoàn chỉnh từ danh mục sản phẩm, giỏ hàng, đặt hàng đến phân quyền quản trị",
          tech: ["ASP.NET MVC", "C#", "SQL Server", "EF Core"],
          github: "https://github.com/vqt2129a/techstore-aspnetmvc-ecommerce",
          fullDescription:
            "Thiết kế và phát triển hệ thống thương mại điện tử trọn quy trình bằng ASP.NET MVC và C#, bao phủ toàn bộ luồng mua sắm từ duyệt danh mục sản phẩm, quản lý giỏ hàng đến xử lý đơn hàng. Xây dựng tầng truy xuất dữ liệu tối ưu với Entity Framework trên SQL Server, giao diện Razor động và hệ thống xác thực phân quyền chặt chẽ giữa khách hàng và quản trị viên.",
        },
        {
          id: "dictionary",
          name: "EVDict",
          tagline:
            "Ứng dụng từ điển Anh - Việt gồm Android client và Backend API hỗ trợ tra cứu từ vựng thời gian thực",
          tech: ["Kotlin", "Android", "REST API"],
          github: "https://github.com/vqt2129a/evdict-android-api",
          fullDescription:
            "Phát triển hệ thống từ điển gồm ứng dụng di động Android viết bằng Kotlin kết nối với Backend RESTful API, cho phép người dùng tìm kiếm và tra cứu nghĩa từ vựng nhanh chóng theo thời gian thực với luồng giao tiếp client-server tối ưu.",
        },
      ],
    },
  },
};
