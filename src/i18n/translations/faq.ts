import type { TriText } from './sections';

/**
 * FAQ questions and answers. Keys follow the FAQ_DATA ids: `<id>.q` and `<id>.a`.
 * Answers must stay factually equivalent across languages.
 */
export const faqTranslations: Record<string, TriText> = {
  'faq.heading': { id: 'Pertanyaan yang Sering Diajukan', en: 'Frequently Asked Questions', zh: '常见问题' },
  'faq.desc': {
    id: 'Temukan jawaban tentang SPI, program pembelajaran, metode pengajaran, dan cara mendaftar.',
    en: 'Find answers about SPI, our programs, teaching approach, and how to enroll.',
    zh: '了解有关 SPI、课程项目、教学方法及报名流程的常见问题解答。',
  },
  'faq.eyebrow': { id: 'FAQ', en: 'FAQ', zh: '常见问题' },
  'faq.search': { id: 'Cari pertanyaan, misalnya "online" atau "biaya"', en: 'Search questions, e.g. "online" or "fees"', zh: '搜索问题，例如“线上”或“费用”' },
  'faq.cat.all': { id: 'Semua', en: 'All', zh: '全部' },
  'faq.cat.about': { id: 'Tentang SPI', en: 'About SPI', zh: '关于 SPI' },
  'faq.cat.program': { id: 'Program', en: 'Programs', zh: '课程' },
  'faq.cat.learn': { id: 'Belajar di SPI', en: 'Learning at SPI', zh: '在 SPI 学习' },
  'faq.cat.join': { id: 'Daftar & lokasi', en: 'Enrolment & locations', zh: '报名与地点' },
  'faq.cat.school': { id: 'Sekolah & mitra', en: 'Schools & partners', zh: '学校与合作' },
  'faq.none': { id: 'Belum ada jawaban untuk pencarian ini. Tanyakan langsung ke tim SPI lewat WhatsApp.', en: 'No answer matches this search yet. Ask the SPI team directly on WhatsApp.', zh: '暂无匹配的答案。请通过 WhatsApp 直接咨询 SPI 团队。' },
  'faq.more': { id: 'Lihat semua pertanyaan', en: 'Show all questions', zh: '查看全部问题' },
  'faq.count': { id: 'pertanyaan', en: 'questions', zh: '个问题' },
  'faq.help.title': { id: 'Masih ada pertanyaan?', en: 'Still have a question?', zh: '还有其他问题？' },
  'faq.help.desc': { id: 'Tim SPI siap membantu memilih program, jadwal, dan cabang.', en: 'The SPI team can help you choose a program, schedule and branch.', zh: 'SPI 团队可以帮助您选择课程、时间和分校。' },
  'faq.help.cta': { id: 'Chat WhatsApp', en: 'Chat on WhatsApp', zh: 'WhatsApp 咨询' },

  'faq-1.q': { id: 'Apa itu SPI?', en: 'What is SPI?', zh: '什么是 SPI？' },
  'faq-1.a': {
    id: 'Sekolah Programming Indonesia (SPI) adalah ekosistem pendidikan teknologi yang mempersiapkan generasi AI-Native melalui Computational Thinking, programming, dan Innovation Engineering. SPI membantu siswa berpikir sistematis, membangun solusi nyata, dan menciptakan inovasi yang relevan dengan kebutuhan dunia nyata.',
    en: 'Sekolah Programming Indonesia (SPI) is a technology education ecosystem that prepares the AI-Native generation through computational thinking, programming, and innovation engineering. SPI helps students think systematically, build real solutions, and create innovations that address real-world needs.',
    zh: '印尼编程学校（Sekolah Programming Indonesia，简称 SPI）是一个科技教育生态，通过计算思维、编程和创新工程培养 AI 原生一代。SPI 帮助学生系统地思考、构建真实的解决方案，并创造贴合现实需求的创新成果。',
  },
  'faq-2.q': {
    id: 'Apa yang membedakan SPI dengan kursus programming biasa?',
    en: 'How is SPI different from a regular programming course?',
    zh: 'SPI 与普通编程课程有什么不同？',
  },
  'faq-2.a': {
    id: 'SPI tidak hanya mengajarkan syntax coding. Pembelajaran dimulai dari Computational Thinking, dilanjutkan dengan kemampuan membangun solusi, hingga menghasilkan inovasi nyata melalui pendekatan Think → Build → Innovate. Siswa belajar memahami masalah, membangun solusi, dan menciptakan dampak — bukan sekadar menyelesaikan latihan.',
    en: 'SPI does more than teach coding syntax. Learning starts with computational thinking, moves on to building solutions, and leads to real innovation through the Think → Build → Innovate approach. Students learn to understand problems, build solutions, and create impact rather than simply complete exercises.',
    zh: 'SPI 不只是教授编程语法。学习从计算思维开始，进而培养构建解决方案的能力，并通过 Think → Build → Innovate 的方法实现真正的创新。学生学会理解问题、构建解决方案并创造影响，而不只是完成练习。',
  },
  'faq-3.q': { id: 'Untuk usia berapa SPI Core?', en: 'What age group is SPI Core for?', zh: 'SPI 核心课程 (SPI Core) 适合哪个年龄段？' },
  'faq-3.a': {
    id: 'SPI Core dirancang untuk membangun fondasi berpikir dan kemampuan teknologi sejak dini, dengan kurikulum bertahap yang disesuaikan jenjang usia — dari pengenalan logika visual hingga text-based programming dan robotics.',
    en: 'SPI Core is designed to build thinking skills and technology foundations from an early age, with a staged curriculum adapted to each age level — from visual logic to text-based programming and robotics.',
    zh: 'SPI 核心课程旨在从小培养思维能力和科技基础，课程按年龄阶段循序渐进——从可视化逻辑入门，到文本编程和机器人。',
  },
  'faq-4.q': { id: 'Apa yang dipelajari di SPI Core?', en: 'What do students learn in SPI Core?', zh: 'SPI 核心课程 (SPI Core) 学习哪些内容？' },
  'faq-4.a': {
    id: 'SPI Core mencakup Computational Thinking, block programming (Scratch & mBlock), Python, MIT App Inventor, Arduino & robotics, hingga eksplorasi AI. Kurikulum terstruktur dalam tahap Foundation, Development, Exploration, dan Research & Innovation.',
    en: 'SPI Core covers computational thinking, block programming (Scratch & mBlock), Python, MIT App Inventor, Arduino & robotics, and AI exploration. The curriculum is structured in four stages: Foundation, Development, Exploration, and Research & Innovation.',
    zh: 'SPI 核心课程涵盖计算思维、积木编程（Scratch 与 mBlock）、Python、MIT App Inventor、Arduino 与机器人，以及 AI 探索。课程分为四个阶段：Foundation（基础）、Development（发展）、Exploration（探索）和 Research & Innovation（研究与创新）。',
  },
  'faq-5.q': { id: 'Apa itu SPI Lab?', en: 'What is SPI Lab?', zh: '什么是 SPI 数字技能实验室 (SPI Lab)？' },
  'faq-5.a': {
    id: 'SPI Lab membantu peserta memanfaatkan teknologi dan AI dalam kehidupan sehari-hari — untuk bekerja lebih produktif, belajar lebih efektif, dan berkarya lebih kreatif. Fokusnya bukan membuat software dari nol, melainkan memanfaatkan software dan AI secara optimal.',
    en: 'SPI Lab helps participants use technology and AI in everyday life — to work more productively, learn more effectively, and create more creatively. The focus is not on building software from scratch, but on making the most of existing software and AI.',
    zh: 'SPI 数字技能实验室帮助学员在日常生活中运用科技与 AI——更高效地工作、更有效地学习、更有创意地创作。重点不是从零开发软件，而是充分利用现有软件和 AI。',
  },
  'faq-6.q': { id: 'Siapa yang cocok mengikuti SPI Lab?', en: 'Who is SPI Lab for?', zh: '谁适合参加 SPI 数字技能实验室 (SPI Lab)？' },
  'faq-6.a': {
    id: 'SPI Lab cocok untuk siswa, orang tua, guru, profesional, dan siapa pun yang ingin menguasai AI for productivity, creative digital tools, business productivity, content creation, dan digital skills tanpa harus menjadi programmer.',
    en: 'SPI Lab suits students, parents, teachers, professionals, and anyone who wants to master AI for productivity, creative digital tools, business productivity, content creation, and digital skills without becoming a programmer.',
    zh: 'SPI 数字技能实验室适合学生、家长、教师、职场人士，以及任何希望掌握 AI 效率工具、创意数字工具、商务效率、内容创作和数字技能，但不需要成为程序员的人。',
  },
  'faq-7.q': { id: 'Apa itu SPI Engineering?', en: 'What is SPI Engineering?', zh: '什么是 SPI 工程进阶课程 (SPI Engineering)？' },
  'faq-7.a': {
    id: 'SPI Engineering adalah jalur spesialisasi profesional bagi siswa yang ingin membangun sistem berskala industri — meliputi Software Engineering, AI Engineering, Data Science, Machine Learning, Computer Vision, IoT, Web Engineering, Cloud & DevOps, dan Cyber Security.',
    en: 'SPI Engineering is a professional specialisation pathway for students who want to build industry-scale systems, covering Software Engineering, AI Engineering, Data Science, Machine Learning, Computer Vision, IoT, Web Engineering, Cloud & DevOps, and Cyber Security.',
    zh: 'SPI 工程进阶课程是面向希望构建行业级系统的学生的专业方向路径，涵盖软件工程、AI 工程、数据科学、机器学习、计算机视觉、物联网、Web 工程、云计算与 DevOps，以及网络安全。',
  },
  'faq-8.q': { id: 'Apa yang dipelajari di SPI Engineering?', en: 'What do students learn in SPI Engineering?', zh: 'SPI 工程进阶课程 (SPI Engineering) 学习哪些内容？' },
  'faq-8.a': {
    id: 'SPI Engineering mencakup seri Software Engineering, AI Engineering, Data Science Engineering, Machine Learning, Computer Vision, NLP, Web Engineering, IoT Engineering, Cloud & DevOps, dan Cyber Security — semuanya berbasis project nyata dan relevan industri.',
    en: 'SPI Engineering includes series in Software Engineering, AI Engineering, Data Science Engineering, Machine Learning, Computer Vision, NLP, Web Engineering, IoT Engineering, Cloud & DevOps, and Cyber Security — all based on real, industry-relevant projects.',
    zh: 'SPI 工程进阶课程包括软件工程、AI 工程、数据科学工程、机器学习、计算机视觉、自然语言处理、Web 工程、物联网工程、云计算与 DevOps 以及网络安全等系列，全部基于真实且贴近行业的项目。',
  },
  'faq-9.q': { id: 'Apakah siswa harus sudah bisa coding?', en: 'Do students need prior coding experience?', zh: '学生需要有编程基础吗？' },
  'faq-9.a': {
    id: 'Tidak. SPI Core dirancang sebagai fondasi utama seluruh pembelajaran SPI. Siswa belajar bertahap dari cara berpikir komputasional, block coding, hingga text-based programming sesuai jenjang dan kesiapan masing-masing.',
    en: 'No. SPI Core is designed as the foundation for all SPI learning. Students progress step by step from computational thinking and block coding to text-based programming, according to their level and readiness.',
    zh: '不需要。SPI 核心课程是所有 SPI 学习的基础。学生会根据自身水平和准备程度，从计算思维、积木编程逐步过渡到文本编程。',
  },
  'faq-10.q': { id: 'Apakah SPI menggunakan AI dalam pembelajaran?', en: 'Does SPI use AI in its teaching?', zh: 'SPI 在教学中使用 AI 吗？' },
  'faq-10.a': {
    id: 'Ya. SPI membangun AI literacy sejak dini — siswa belajar berkolaborasi dengan AI sebagai alat yang mempercepat proses pembangunan solusi, sambil tetap menjadi perancang, pengarah, dan pengambil keputusan.',
    en: 'Yes. SPI builds AI literacy from an early age. Students learn to work with AI as a tool that speeds up building solutions, while remaining the designers, directors, and decision-makers.',
    zh: '是的。SPI 从小培养 AI 素养——学生学习把 AI 当作加快构建解决方案的工具，同时始终担任设计者、主导者和决策者。',
  },
  'faq-11.q': { id: 'Apakah siswa membuat project nyata?', en: 'Do students build real projects?', zh: '学生会做真实的项目吗？' },
  'faq-11.a': {
    id: 'Ya. Seluruh pembelajaran SPI berbasis Project-Based Learning. Siswa membangun solusi nyata — mulai dari IoT, game, aplikasi web, AI/ML, hingga sistem otomatisasi — yang dapat dijadikan portofolio dan presentasi.',
    en: 'Yes. All SPI learning is project-based. Students build real solutions — from IoT, games, and web apps to AI/ML and automation systems — that they can use for their portfolio and presentations.',
    zh: '是的。SPI 的所有学习都采用项目式学习。学生会构建真实的解决方案——从物联网、游戏、网页应用，到 AI/机器学习和自动化系统——并可用于作品集和展示。',
  },
  'faq-12.q': { id: 'Apakah SPI memiliki program untuk sekolah?', en: 'Does SPI offer programs for schools?', zh: 'SPI 有面向学校的课程吗？' },
  'faq-12.a': {
    id: 'Ya. SPI InSchool menghadirkan model implementasi Computational Thinking, AI literacy, dan programming yang disesuaikan dengan kebutuhan sekolah — tanpa harus mengubah kurikulum inti sekolah.',
    en: "Yes. SPI InSchool provides an implementation model for computational thinking, AI literacy, and programming tailored to each school's needs — without changing the school's core curriculum.",
    zh: '有。SPI 校园课程 (SPI InSchool) 提供根据学校需求定制的计算思维、AI 素养和编程实施方案，无需改变学校的核心课程。',
  },
  'faq-13.q': { id: 'Apa itu SPI InSchool?', en: 'What is SPI InSchool?', zh: '什么是 SPI 校园课程 (SPI InSchool)？' },
  'faq-13.a': {
    id: 'SPI InSchool bukan sekadar memindahkan kelas SPI ke sekolah. Program ini menghadirkan kurikulum terstruktur, pelatihan guru, project-based learning kontekstual, assessment, sertifikasi, dan kemitraan jangka panjang dengan institusi pendidikan.',
    en: 'SPI InSchool is more than moving SPI classes into a school. The program provides a structured curriculum, teacher training, contextual project-based learning, assessment, certification, and long-term partnerships with educational institutions.',
    zh: 'SPI 校园课程不只是把 SPI 的课堂搬进学校。该项目提供系统化课程、教师培训、情境化项目式学习、评估、认证，以及与教育机构的长期合作。',
  },
  'faq-14.q': {
    id: 'Bagaimana hubungan SPI Core, SPI Lab, SPI Engineering, dan SPI InSchool?',
    en: 'How do SPI Core, SPI Lab, SPI Engineering, and SPI InSchool fit together?',
    zh: 'SPI Core、SPI Lab、SPI Engineering 和 SPI InSchool 之间是什么关系？',
  },
  'faq-14.a': {
    id: 'Keempat produk membentuk ekosistem SPI: SPI Core sebagai fondasi berpikir dan teknologi, SPI Lab untuk teknologi sehari-hari, SPI Engineering untuk jalur profesional, dan SPI InSchool untuk membawa filosofi SPI ke sekolah. Setiap produk menjawab kebutuhan belajar yang berbeda.',
    en: "The four programs form the SPI ecosystem: SPI Core for thinking and technology foundations, SPI Lab for everyday technology, SPI Engineering for the professional pathway, and SPI InSchool for bringing SPI's philosophy into schools. Each program serves a different learning need.",
    zh: '这四个课程共同构成 SPI 学习生态：SPI 核心课程 (SPI Core) 奠定思维与科技基础，SPI 数字技能实验室 (SPI Lab) 聚焦日常科技应用，SPI 工程进阶课程 (SPI Engineering) 面向专业发展路径，SPI 校园课程 (SPI InSchool) 将 SPI 的理念带入学校。每个课程满足不同的学习需求。',
  },
  'faq-15.q': { id: 'Bagaimana cara mencoba atau mendaftar SPI?', en: 'How can I try or enroll in SPI?', zh: '如何试听或报名 SPI？' },
  'faq-15.a': {
    id: 'Anda dapat mengikuti kelas uji coba gratis 60 menit melalui tombol "Coba Kelas Gratis" di website, atau mendaftar kelas reguler melalui menu "Pendaftaran". Tim SPI akan menghubungi Anda untuk konsultasi jadwal dan program yang sesuai.',
    en: 'You can book a free 60-minute trial class with the "Try a Free Class" button on the website, or enroll in regular classes through the "Register" menu. The SPI team will contact you to discuss a suitable schedule and program.',
    zh: '您可以通过网站上的「免费试听课程」按钮预约 60 分钟免费试听课，或通过「注册报名」菜单报名常规课程。SPI 团队会与您联系，协助安排合适的时间和课程。',
  },
  'faq-16.q': { id: 'Bagaimana bisnis dapat bekerja sama dengan SPI?', en: 'How can a business partner with SPI?', zh: '企业如何与 SPI 合作？' },
  'faq-16.a': {
    id: 'SPI terbuka untuk kemitraan dengan bisnis, organisasi, dan institusi. Kunjungi halaman Kemitraan atau hubungi tim SPI melalui WhatsApp untuk membahas kolaborasi program, sponsorship, atau integrasi teknologi pendidikan.',
    en: 'SPI welcomes partnerships with businesses, organisations, and institutions. Visit the Partnership page or contact the SPI team on WhatsApp to discuss program collaboration, sponsorship, or education technology integration.',
    zh: 'SPI 欢迎与企业、组织和机构合作。请访问合作页面，或通过 WhatsApp 联系 SPI 团队，洽谈课程合作、赞助或教育科技整合。',
  },
  'faq-17.q': { id: 'Apa itu SPI Innovation Festival?', en: 'What is the SPI Innovation Festival?', zh: '什么是 SPI 创新节（SPI Innovation Festival）？' },
  'faq-17.a': {
    id: 'SPI Innovation Festival adalah ajang showcase inovasi teknologi siswa SPI — tempat siswa mempresentasikan project nyata, berkolaborasi, dan merayakan pencapaian. Festival direncanakan hadir di Jakarta, Surabaya, Malang, Solo, dan Yogyakarta. Status: segera hadir.',
    en: 'The SPI Innovation Festival is a showcase of SPI students’ technology innovations, where students present real projects, collaborate, and celebrate their achievements. The festival is planned for Jakarta, Surabaya, Malang, Solo, and Yogyakarta. Status: coming soon.',
    zh: 'SPI 创新节是展示 SPI 学生科技创新成果的活动，学生可以在这里展示真实项目、相互协作并庆祝成就。创新节计划在雅加达、泗水、玛琅、梭罗和日惹举办。状态：即将推出。',
  },
  'faq-18.q': { id: 'Apakah SPI membuka kelas online?', en: 'Does SPI offer online classes?', zh: 'SPI 有线上课程吗？' },
  'faq-18.a': {
    id: 'Ya. Selain kelas tatap muka di cabang, SPI membuka kelas online dengan kurikulum yang sama. Siswa tetap naik level bertahap dan orang tua tetap menerima laporan perkembangan.',
    en: 'Yes. Besides in-person classes at the branches, SPI runs online classes with the same curriculum. Students still move up level by level and parents still receive progress reports.',
    zh: '有。除了在分校的线下课程，SPI 也开设课程内容相同的线上课程。学生同样逐级晋升，家长同样会收到学习进度报告。',
  },
  'faq-19.q': { id: 'Di mana saja lokasi SPI?', en: 'Where are SPI’s locations?', zh: 'SPI 在哪些城市有分校？' },
  'faq-19.a': {
    id: 'SPI memiliki cabang di Jakarta Barat, Surabaya, Malang, Solo, dan Yogyakarta. Alamat lengkap dan petunjuk arah ada di bagian "Temukan SPI di Dekat Anda" dan di halaman masing-masing cabang. Bagi yang jauh dari cabang, tersedia kelas online.',
    en: 'SPI has branches in West Jakarta, Surabaya, Malang, Solo and Yogyakarta. Full addresses and directions are in the "Find SPI Near You" section and on each branch page. Online classes are available for families far from a branch.',
    zh: 'SPI 在西雅加达、泗水、玛琅、梭罗和日惹设有分校。完整地址和路线可在"寻找您附近的 SPI"板块及各分校页面查看。离分校较远的家庭可选择线上课程。',
  },
  'faq-20.q': { id: 'Bagaimana orang tua memantau perkembangan anak?', en: 'How can parents follow their child’s progress?', zh: '家长如何了解孩子的学习进度？' },
  'faq-20.a': {
    id: 'Di akhir setiap level, orang tua menerima laporan perkembangan tertulis (student report) berisi kemampuan yang sudah dikuasai dan proyek yang dikerjakan anak, beserta saran langkah berikutnya.',
    en: 'At the end of every level, parents receive a written progress report (student report) on the skills their child has mastered and the projects they built, with suggestions for the next step.',
    zh: '每个级别结束时，家长会收到一份书面学习报告（student report），说明孩子已掌握的能力、完成的项目以及下一步建议。',
  },
  'faq-21.q': { id: 'Bagaimana memilih program atau kelas yang tepat?', en: 'How do I choose the right program or class?', zh: '如何选择合适的课程？' },
  'faq-21.a': {
    id: 'Gunakan Penasihat Program di halaman Jelajahi SPI: jawab beberapa pertanyaan singkat tentang minat, pengalaman, dan tujuan, lalu dapatkan rekomendasi kelas awal beserta alasannya. Setelah itu, ikuti kelas percobaan gratis agar mentor bisa memastikan level yang pas.',
    en: 'Use the Program Advisor on the Explore SPI page: answer a few short questions about interests, experience and goals, and get a recommended starting class with the reasons. Then join a free trial class so a mentor can confirm the right level.',
    zh: '使用"探索 SPI"页面上的课程顾问：回答几个关于兴趣、经验和目标的简短问题，即可获得推荐的起始课程及理由。之后参加免费体验课，由导师确认合适的级别。',
  },
  'faq-22.q': { id: 'Anak sudah pernah belajar coding. Apakah harus mulai dari awal?', en: 'My child already knows some coding. Do they have to start from the beginning?', zh: '孩子已经学过编程，需要从头开始吗？' },
  'faq-22.a': {
    id: 'Tidak harus. Di kelas percobaan, mentor melihat kemampuan anak, lalu anak memulai dari level yang sesuai. Penasihat Program juga memiliki soal singkat untuk membantu memperkirakan level awal.',
    en: 'Not necessarily. In the trial class a mentor looks at what your child can already do, and they start at the matching level. The Program Advisor also has a short skill check to help estimate the starting level.',
    zh: '不一定。在体验课中，导师会了解孩子的现有能力，再让孩子从相应级别开始。课程顾问中也有简短的能力测试，帮助估计起始级别。',
  },
  'faq-23.q': { id: 'Berapa biaya belajar di SPI?', en: 'How much does SPI cost?', zh: 'SPI 的学费是多少？' },
  'faq-23.a': {
    id: 'Biaya bergantung pada program, cabang, dan jadwal yang dipilih. Untuk rincian terbaru, hubungi tim SPI melalui WhatsApp. Kelas percobaannya gratis.',
    en: 'Fees depend on the program, branch and schedule. For current details, contact the SPI team on WhatsApp. The trial class is free.',
    zh: '费用取决于所选课程、分校和时间安排。如需最新详情，请通过 WhatsApp 联系 SPI 团队。体验课免费。',
  },
  'faq-24.q': { id: 'Apakah ada materi belajar gratis dari SPI?', en: 'Does SPI have free learning materials?', zh: 'SPI 有免费学习资料吗？' },
  'faq-24.a': {
    id: 'Ada. Ebook "Berpikir Seperti Programmer" bisa diminta gratis di halaman Free Resources, dan anak bisa mencoba game coding Codeverse di halaman Jelajahi SPI tanpa perlu membuat akun.',
    en: 'Yes. The ebook "Berpikir Seperti Programmer" (Think Like a Programmer) can be requested for free on the Free Resources page, and children can play the Codeverse coding games on the Explore SPI page without an account.',
    zh: '有。电子书《Berpikir Seperti Programmer》（像程序员一样思考）可在"免费资源"页面免费申请；孩子也可以在"探索 SPI"页面免账号体验 Codeverse 编程游戏。',
  },
};
