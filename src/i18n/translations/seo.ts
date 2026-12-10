import type { TriText } from './sections';

/**
 * Search and share snippets: each page's <title> and meta description.
 * Keep titles under about 60 characters and descriptions under about 160, since search results cut longer text.
 */
export const seoTranslations: Record<string, TriText> = {
  'seo.bulletin.title': { id: 'Buletin SPI Indonesia', en: 'SPI Indonesia Bulletin', zh: 'SPI 印度尼西亚简报' },
  'seo.bulletin.desc': { id: 'Bacaan SPI tentang pendidikan teknologi, cara berpikir, dan pendampingan belajar anak.', en: 'SPI articles on technology education, thinking, and supporting children’s learning.', zh: 'SPI 关于科技教育、思维和支持儿童学习的文章。' },
  'seo.privacy.title': {
    id: 'Kebijakan Privasi | Sekolah Programming Indonesia',
    en: 'Privacy Policy | Sekolah Programming Indonesia',
    zh: '隐私政策 | Sekolah Programming Indonesia',
  },
  'seo.privacy.desc': {
    id: 'Cara SPI mengumpulkan, menggunakan, menyimpan, dan melindungi data pengguna website serta peserta program.',
    en: 'How SPI collects, uses, stores and protects website user and program participant data.',
    zh: '了解 SPI 如何收集、使用、存储和保护网站用户及课程参与者的数据。',
  },
  'seo.home.title': {
    id: 'Sekolah Programming Indonesia (SPI) | Bukan Sekadar Belajar Coding',
    en: 'Sekolah Programming Indonesia (SPI) | More Than Learning to Code',
    zh: 'Sekolah Programming Indonesia (SPI) | 不只是学编程',
  },
  'seo.home.desc': {
    id: 'Sekolah Programming Indonesia membantu anak mengembangkan cara berpikir logis, memecahkan masalah, dan membangun proyek nyata melalui programming dan teknologi AI. Coba kelas gratis.',
    en: 'Sekolah Programming Indonesia helps children build logical thinking, problem solving and real projects through programming and AI. Try a free class.',
    zh: 'Sekolah Programming Indonesia 通过编程与 AI 技术，帮助孩子培养逻辑思维、解决问题的能力，并完成真实项目。可免费试听。',
  },

  'seo.free_resources.title': {
    id: 'Panduan Belajar Gratis: Coding, Robotik & AI untuk Anak | SPI',
    en: 'Free Learning Guides: Coding, Robotics & AI for Kids | SPI',
    zh: '免费学习指南：儿童编程、机器人与 AI | SPI',
  },
  'seo.free_resources.desc': {
    id: 'Ebook gratis "Berpikir Seperti Programmer" untuk orang tua (PDF dikirim ke email), plus panduan Scratch, robotika, AI, Python, dan web development dari SPI yang segera hadir.',
    en: 'Free ebook "Berpikir Seperti Programmer" for parents (PDF sent by email), plus upcoming SPI guides to Scratch, robotics, AI, Python and web development.',
    zh: '送给家长的免费电子书《Berpikir Seperti Programmer》（PDF 发送到邮箱），以及即将推出的 SPI Scratch、机器人、AI、Python 和网页开发指南。',
  },
  'seo.partner.title': {
    id: 'SPI Freelance Marketing Partner: Bergabung & Dapatkan Komisi | SPI',
    en: 'SPI Freelance Marketing Partner: Join and Earn Commissions | SPI',
    zh: 'SPI 自由营销合作伙伴：加入并赚取佣金 | SPI',
  },
  'seo.partner.desc': {
    id: 'Bergabung sebagai mitra marketing independen SPI, perkenalkan program edukasi teknologi ke jaringan Anda, dan dapatkan komisi dari pendaftaran siswa.',
    en: 'Join SPI as an independent marketing partner, introduce technology education programs to your network and earn commissions from student enrollments.',
    zh: '成为 SPI 独立营销合作伙伴，向您的人脉介绍科技教育课程，并从学员报名中获得佣金。',
  },

  'seo.hoc.title': {
    id: 'Daftar Lomba Hour of Code 2026 | Sekolah Programming Indonesia',
    en: 'Register for Hour of Code 2026 | Sekolah Programming Indonesia',
    zh: '报名 Hour of Code 2026 | Sekolah Programming Indonesia',
  },
  'seo.hoc.desc': {
    id: 'Daftar 6th International Coding Competition: Hour of Code 2026, 1 sampai 15 Desember 2026. Gratis untuk pelajar SD, SMP, dan SMA.',
    en: 'Register for the 6th International Coding Competition: Hour of Code 2026, 1 to 15 December 2026. Free for primary, middle and high school students.',
    zh: '报名第六届国际编程比赛 Hour of Code 2026，2026 年 12 月 1 日至 15 日，面向中小学生免费。',
  },

  'seo.ebook.title': {
    id: 'Ebook Gratis: Berpikir Seperti Programmer | Sekolah Programming Indonesia',
    en: 'Free Ebook: Think Like a Programmer | Sekolah Programming Indonesia',
    zh: '免费电子书：像程序员一样思考 | Sekolah Programming Indonesia',
  },
  'seo.ebook.desc': {
    id: 'Ebook gratis untuk orang tua: 6 aktivitas tanpa komputer untuk melatih anak usia 6–12 tahun berpikir logis dan memecahkan masalah. Dikirim ke email Anda.',
    en: 'A free ebook for parents: 6 screen-free activities to help children aged 6 to 12 think logically and solve problems. Sent to your email.',
    zh: '为家长准备的免费电子书：6 个无需电脑的活动，帮助 6 至 12 岁的孩子培养逻辑思维与解决问题的能力。将发送到您的邮箱。',
  },
  'seo.holiday.title': {
    id: 'SPI Holiday Program 2026 | Python & AI Bootcamp',
    en: 'SPI Holiday Program 2026 | Python & AI Bootcamp',
    zh: 'SPI Holiday Program 2026 | Python 与 AI 训练营',
  },
  'seo.holiday.desc': {
    id: 'Isi liburan dengan belajar Python dan Artificial Intelligence bersama Sekolah Programming Indonesia pada 21–23 Desember 2026.',
    en: 'Spend the holiday learning Python and Artificial Intelligence with Sekolah Programming Indonesia on 21–23 December 2026.',
    zh: '2026 年 12 月 21–23 日，与 Sekolah Programming Indonesia 一起在假期学习 Python 与人工智能。',
  },

  'seo.core.title': {
    id: 'SPI Core: Kelas Coding & Programming untuk Anak | SPI',
    en: 'SPI Core: Coding & Programming Classes for Kids | SPI',
    zh: 'SPI Core：儿童编程课程 | SPI',
  },
  'seo.core.desc': {
    id: 'SPI Core: belajar Computational Thinking, block programming, Python, dan aplikasi mobile untuk anak dan remaja. Coba kelas gratis.',
    en: 'SPI Core: learn Computational Thinking, block programming, Python and mobile apps for children and teens. Try a free class.',
    zh: 'SPI Core：面向儿童与青少年，学习计算思维、积木编程、Python 与移动应用开发。可免费试听。',
  },

  'seo.lab.title': {
    id: 'SPI Lab: Teknologi & AI untuk Anak | SPI',
    en: 'SPI Lab: Technology & AI for Kids | SPI',
    zh: 'SPI Lab：儿童科技与 AI | SPI',
  },
  'seo.lab.desc': {
    id: 'SPI Lab: belajar teknologi dan AI untuk kehidupan sehari-hari lewat proyek nyata dan kategori belajar yang terarah.',
    en: 'SPI Lab: learn everyday technology and AI through real projects and focused learning categories.',
    zh: 'SPI Lab：通过真实项目和分类课程，学习贴近生活的科技与 AI。',
  },

  'seo.engineering.title': {
    id: 'SPI Engineering: Jalur Teknologi Profesional | SPI',
    en: 'SPI Engineering: Professional Technology Track | SPI',
    zh: 'SPI Engineering：专业科技学习路径 | SPI',
  },
  'seo.engineering.desc': {
    id: 'SPI Engineering: jalur spesialisasi teknologi profesional bagi siswa yang ingin mendalami rekayasa dan pengembangan teknologi.',
    en: 'SPI Engineering: a specialist technology track for students who want to go deeper into engineering and technology development.',
    zh: 'SPI Engineering：面向希望深入工程与技术开发的学生的专业方向课程。',
  },

  'seo.inschool.title': {
    id: 'SPI InSchool: Kurikulum Teknologi untuk Sekolah | SPI',
    en: 'SPI InSchool: Technology Curriculum for Schools | SPI',
    zh: 'SPI InSchool：学校科技课程 | SPI',
  },
  'seo.inschool.desc': {
    id: 'SPI InSchool: kurikulum dan program teknologi untuk sekolah, termasuk pengembangan kompetensi guru.',
    en: 'SPI InSchool: curriculum and technology programs for schools, including teacher development.',
    zh: 'SPI InSchool：为学校提供的科技课程与项目，并包括教师能力培训。',
  },

  'seo.classes.title': {
    id: 'Kelas SPI | Sekolah Programming Indonesia',
    en: 'SPI Classes | Sekolah Programming Indonesia',
    zh: 'SPI 课程 | Sekolah Programming Indonesia',
  },
  'seo.classes.desc': {
    id: 'Daftar kelas SPI untuk anak dan remaja: SPI Core, Lab, Engineering, dan InSchool.',
    en: 'SPI classes for children and teens: SPI Core, Lab, Engineering and InSchool.',
    zh: 'SPI 面向儿童与青少年的课程：SPI Core、Lab、Engineering 与 InSchool。',
  },

  'seo.discover.title': {
    id: 'Jelajahi SPI | Sekolah Programming Indonesia',
    en: 'Explore SPI | Sekolah Programming Indonesia',
    zh: '探索 SPI | Sekolah Programming Indonesia',
  },
  'seo.discover.desc': {
    id: 'Jelajahi program, kurikulum, dan jalur belajar SPI. Temukan program yang cocok untuk anak dan remaja.',
    en: 'Explore SPI programs, curriculum and learning paths. Find the right program for your child.',
    zh: '探索 SPI 的课程、学习内容与学习路径，找到适合孩子的课程。',
  },

  'seo.discover_report.title': {
    id: 'Laporan Eksplorasi | Sekolah Programming Indonesia',
    en: 'Exploration Report | Sekolah Programming Indonesia',
    zh: '探索报告 | Sekolah Programming Indonesia',
  },
  'seo.discover_report.desc': {
    id: 'Laporan eksplorasi minat dan kecocokan program SPI.',
    en: 'An exploration report on interests and program fit at SPI.',
    zh: 'SPI 兴趣探索与课程匹配报告。',
  },

  'seo.about.title': {
    id: 'Tentang SPI | Sekolah Programming Indonesia',
    en: 'About SPI | Sekolah Programming Indonesia',
    zh: '关于 SPI | Sekolah Programming Indonesia',
  },
  'seo.about.desc': {
    id: 'Mengenal Sekolah Programming Indonesia: visi, misi, dan cara SPI membangun generasi AI-Native yang berpikir, membangun, dan berinovasi.',
    en: 'About Sekolah Programming Indonesia: our vision, mission, and how SPI builds an AI-native generation that thinks, builds and innovates.',
    zh: '了解 Sekolah Programming Indonesia 的愿景与使命，以及 SPI 如何培养会思考、会创造、勇于创新的 AI 原生一代。',
  },

  'seo.ai_literacy.title': {
    id: 'Gerakan AI Literacy | SPI',
    en: 'AI Literacy Movement | SPI',
    zh: 'AI 素养运动 | SPI',
  },
  'seo.ai_literacy.desc': {
    id: 'Gerakan AI Literacy dari SPI: literasi AI untuk anak, remaja, dan orang tua.',
    en: 'SPI’s AI Literacy movement: AI literacy for children, teens and parents.',
    zh: 'SPI 的 AI 素养运动：为孩子、青少年和家长提供 AI 素养教育。',
  },

  'seo.career.title': {
    id: 'Karier di SPI | Sekolah Programming Indonesia',
    en: 'Careers at SPI | Sekolah Programming Indonesia',
    zh: 'SPI 招聘 | Sekolah Programming Indonesia',
  },
  'seo.career.desc': {
    id: 'Lowongan dan peluang karier di Sekolah Programming Indonesia.',
    en: 'Jobs and career opportunities at Sekolah Programming Indonesia.',
    zh: 'Sekolah Programming Indonesia 的招聘与职业机会。',
  },

  'seo.projects.title': {
    id: 'Karya Siswa SPI | Sekolah Programming Indonesia',
    en: 'Student Projects | Sekolah Programming Indonesia',
    zh: '学生作品 | Sekolah Programming Indonesia',
  },
  'seo.projects.desc': {
    id: 'Karya nyata siswa SPI: aplikasi, robot, dan game buatan siswa dari kelas SPI.',
    en: 'Real projects by SPI students: apps, robots and games built in SPI classes.',
    zh: 'SPI 学生的真实作品：在 SPI 课堂上完成的应用、机器人与游戏。',
  },

  'seo.journey.title': {
    id: 'Learning Journey SPI | Sekolah Programming Indonesia',
    en: 'SPI Learning Journey | Sekolah Programming Indonesia',
    zh: 'SPI 学习旅程 | Sekolah Programming Indonesia',
  },
  'seo.journey.desc': {
    id: 'Perjalanan belajar di SPI, dari eksplorasi dan membangun hingga berinovasi.',
    en: 'The SPI learning journey: from exploring and building to innovating.',
    zh: 'SPI 学习旅程：从探索、动手创造到持续创新。',
  },

  'seo.csr.title': {
    id: 'CSR SPI | Sekolah Programming Indonesia',
    en: 'SPI CSR | Sekolah Programming Indonesia',
    zh: 'SPI 企业社会责任 | Sekolah Programming Indonesia',
  },
  'seo.csr.desc': {
    id: 'Program tanggung jawab sosial SPI untuk memperluas akses belajar teknologi.',
    en: 'SPI’s social responsibility programs to widen access to technology learning.',
    zh: 'SPI 的社会责任项目，旨在扩大科技学习的机会。',
  },

  'seo.partnership.title': {
    id: 'Kemitraan & Franchise SPI | Sekolah Programming Indonesia',
    en: 'SPI Partnership & Franchise | Sekolah Programming Indonesia',
    zh: 'SPI 合作与加盟 | Sekolah Programming Indonesia',
  },
  'seo.partnership.desc': {
    id: 'Kemitraan dan franchise SPI untuk sekolah, korporat, komunitas, dan institusi. Hubungi tim SPI.',
    en: 'SPI partnerships and franchise for schools, companies, communities and institutions. Contact the SPI team.',
    zh: 'SPI 面向学校、企业、社区与机构的合作及加盟机会。欢迎联系 SPI 团队。',
  },

  'seo.blog.title': {
    id: 'Blog SPI | Tips Coding, AI, dan Pendidikan Teknologi',
    en: 'SPI Blog | Coding, AI and Tech Education Tips',
    zh: 'SPI 博客 | 编程、AI 与科技教育',
  },
  'seo.blog.desc': {
    id: 'Artikel seputar coding, AI, dan pendidikan teknologi untuk anak dan orang tua dari SPI.',
    en: 'Articles from SPI on coding, AI and technology education for children and parents.',
    zh: 'SPI 发布的编程、AI 与科技教育文章，面向孩子与家长。',
  },

  'seo.journal.title': {
    id: 'Jurnal SPI | Sekolah Programming Indonesia',
    en: 'SPI Journal | Sekolah Programming Indonesia',
    zh: 'SPI 期刊 | Sekolah Programming Indonesia',
  },
  'seo.journal.desc': {
    id: 'Jurnal SPI: tulisan dan riset seputar pembelajaran programming dan teknologi.',
    en: 'SPI Journal: writing and research on programming and technology learning.',
    zh: 'SPI 期刊：关于编程与科技学习的文章与研究。',
  },

  'seo.achievement.title': {
    id: 'Prestasi Siswa SPI | Sekolah Programming Indonesia',
    en: 'SPI Student Achievements | Sekolah Programming Indonesia',
    zh: 'SPI 学生成就 | Sekolah Programming Indonesia',
  },
  'seo.achievement.desc': {
    id: 'Pencapaian siswa SPI di berbagai kompetisi teknologi, di tingkat nasional dan internasional.',
    en: 'SPI student achievements in technology competitions at national and international levels.',
    zh: 'SPI 学生在国内外科技竞赛中的成就。',
  },

  'seo.events.title': {
    id: 'Acara SPI | Workshop & Kegiatan',
    en: 'SPI Events | Workshops & Activities',
    zh: 'SPI 活动 | 工作坊与课程活动',
  },
  'seo.events.desc': {
    id: 'Workshop, lomba, dan acara SPI untuk anak, remaja, dan orang tua.',
    en: 'SPI workshops, competitions and events for children, teens and parents.',
    zh: 'SPI 为孩子、青少年与家长举办的工作坊、比赛与活动。',
  },

  'seo.gallery.title': {
    id: 'Galeri Kegiatan SPI | Sekolah Programming Indonesia',
    en: 'SPI Gallery | Sekolah Programming Indonesia',
    zh: 'SPI 相册 | Sekolah Programming Indonesia',
  },
  'seo.gallery.desc': {
    id: 'Dokumentasi kegiatan belajar, lomba, dan workshop SPI.',
    en: 'Photos from SPI classes, competitions and workshops.',
    zh: 'SPI 课程、比赛与工作坊的活动照片。',
  },

  'seo.acara_daftar.title': {
    id: 'Daftar SPI Workshop Series 2026 | SPI',
    en: 'Register for SPI Workshop Series 2026 | SPI',
    zh: '报名 SPI 工作坊系列 2026 | SPI',
  },
  'seo.acara_daftar.desc': {
    id: 'Formulir pendaftaran SPI Workshop Series 2026.',
    en: 'Registration form for SPI Workshop Series 2026.',
    zh: 'SPI 工作坊系列 2026 报名表。',
  },

  'seo.ai_literacy_daftar.title': {
    id: 'Daftar AI Literacy | SPI',
    en: 'Register for AI Literacy | SPI',
    zh: '报名 AI 素养课程 | SPI',
  },
  'seo.ai_literacy_daftar.desc': {
    id: 'Formulir pendaftaran Gerakan AI Literacy SPI.',
    en: 'Registration form for the SPI AI Literacy movement.',
    zh: 'SPI AI 素养运动报名表。',
  },
};
