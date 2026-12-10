/**
 * "Bingung memilih program?": the program advisor.
 *
 * A rule-based placement engine, written the way an SPI academic advisor reasons:
 *  1. Who is learning decides the product family (child/teen → SPI Core, adult → Lab or Engineering, school → InSchool).
 *  2. Age sets the ceiling (4–6 always starts at Preschool; 7–9 stays in the block-based Foundation classes).
 *  3. Experience sets the starting class, but self-reports are checked: a short puzzle verifies the claimed level,
 *     and the hardest project the learner has made must agree with it. Over-claims are capped.
 *  4. Interest and focus pick the track inside the level (robotics → Arduino → IoT; AI → App Inventor AI → data…).
 *  5. Goal, available time and need for guidance decide between neighbours (Core vs Lab vs Engineering) and
 *     lower the confidence when the answers pull in different directions.
 * The result names one starting class, the two classes after it, an alternative, the reasons, and a confidence.
 *
 * Pure TypeScript with no imports, so it runs in the browser and in scripts/test-recommender.mjs.
 */

export type Interest = 'game' | 'coding' | 'ai' | 'robotics';
export type Lang = 'id' | 'en' | 'zh';
export type Copy = { id: string; en: string; zh: string };
export type Product = 'SPI Core' | 'SPI Lab' | 'SPI Engineering' | 'SPI InSchool';

export type QuestionId =
  | 'who' | 'age' | 'focus' | 'experience' | 'evidence' | 'check_basic' | 'check_text'
  | 'goal' | 'time' | 'support' | 'mode' | 'school_level' | 'school_need';

export interface Option { value: string; label: Copy; hint?: Copy }
export interface Question { id: QuestionId; prompt: Copy; help?: Copy; options: Option[] }
export type Answers = Partial<Record<QuestionId, string>>;

export type CourseId =
  | 'preschool' | 'block' | 'robotics' | 'mobile' | 'ai_appinv' | 'python' | 'web' | 'iot' | 'data'
  | 'lab_ai' | 'lab_office' | 'lab_design'
  | 'eng_software' | 'eng_ai' | 'eng_data' | 'eng_ml'
  | 'ins_extra' | 'ins_curriculum' | 'ins_teacher' | 'ins_lab';

export interface Course { id: CourseId; product: Product; code?: string; name: Copy; learn: Copy }

const c = (id: string, en: string, zh: string): Copy => ({ id, en, zh });

export const COURSES: Record<CourseId, Course> = {
  preschool: { id: 'preschool', product: 'SPI Core', code: 'Early Discovery', name: c('Preschool', 'Preschool', '学前启蒙'), learn: c('Logika dan urutan lewat balok Lego Feelo, sebelum mengenal layar.', 'Logic and sequencing with Lego Feelo blocks, before screens.', '用 Lego Feelo 积木学习逻辑和顺序，先不使用屏幕。') },
  block: { id: 'block', product: 'SPI Core', code: 'Foundation 1.0', name: c('Block-Based Programming', 'Block-Based Programming', '积木式编程'), learn: c('Membuat game dan animasi dengan Scratch dan mBlock: urutan, perulangan, kondisi.', 'Games and animations in Scratch and mBlock: sequences, loops, conditions.', '用 Scratch 和 mBlock 做游戏和动画：顺序、循环、条件。') },
  robotics: { id: 'robotics', product: 'SPI Core', code: 'Foundation 1.1', name: c('Robotics', 'Robotics', '机器人'), learn: c('Merakit dan memprogram robot dengan Arduino Uno dan mBlock.', 'Building and programming robots with Arduino Uno and mBlock.', '用 Arduino Uno 和 mBlock 搭建并编程机器人。') },
  mobile: { id: 'mobile', product: 'SPI Core', code: 'Foundation 1.2', name: c('Mobile App Development', 'Mobile App Development', '手机应用开发'), learn: c('Membuat aplikasi HP sungguhan dengan MIT App Inventor.', 'Real phone apps with MIT App Inventor.', '用 MIT App Inventor 做真正的手机应用。') },
  ai_appinv: { id: 'ai_appinv', product: 'SPI Core', code: 'Development 2.0', name: c('AI with MIT App Inventor', 'AI with MIT App Inventor', '用 MIT App Inventor 学 AI'), learn: c('Aplikasi yang mengenali gambar dan suara: dasar AI yang bisa dipegang.', 'Apps that recognise images and sounds: hands-on AI basics.', '能识别图像和声音的应用：动手学 AI 基础。') },
  python: { id: 'python', product: 'SPI Core', code: 'Development 2.1', name: c('Python', 'Python', 'Python'), learn: c('Pemrograman teks: logika, struktur data, dan proyek Python.', 'Text programming: logic, data structures and Python projects.', '文本编程：逻辑、数据结构和 Python 项目。') },
  web: { id: 'web', product: 'SPI Core', code: 'Development 2.2', name: c('Web Development', 'Web Development', '网页开发'), learn: c('Membuat website dan web app dengan HTML, CSS, dan JavaScript.', 'Websites and web apps with HTML, CSS and JavaScript.', '用 HTML、CSS 和 JavaScript 做网站和网页应用。') },
  iot: { id: 'iot', product: 'SPI Core', code: 'Development 2.3', name: c('Internet of Things', 'Internet of Things', '物联网'), learn: c('Alat pintar dengan Arduino, Wokwi, dan sensor yang terhubung internet.', 'Smart devices with Arduino, Wokwi and connected sensors.', '用 Arduino、Wokwi 和联网传感器做智能设备。') },
  data: { id: 'data', product: 'SPI Core', code: 'Development 2.4', name: c('Data Science', 'Data Science', '数据科学'), learn: c('Mengolah data, membuat grafik, dan prediksi sederhana dengan AI.', 'Working with data, charts and simple AI predictions.', '处理数据、制作图表和简单的 AI 预测。') },
  lab_ai: { id: 'lab_ai', product: 'SPI Lab', name: c('AI for Work', 'AI for Work', '职场 AI'), learn: c('Memakai ChatGPT, Gemini, dan alat AI lain untuk belajar dan bekerja lebih cepat.', 'Using ChatGPT, Gemini and other AI tools to study and work faster.', '用 ChatGPT、Gemini 等 AI 工具更高效地学习和工作。') },
  lab_office: { id: 'lab_office', product: 'SPI Lab', name: c('Office & Productivity', 'Office & Productivity', '办公与效率'), learn: c('Excel, Docs, dan Slides tingkat lanjut, plus otomatisasi tugas rutin.', 'Advanced Excel, Docs and Slides, plus automating routine tasks.', '进阶 Excel、Docs、Slides，以及自动化日常任务。') },
  lab_design: { id: 'lab_design', product: 'SPI Lab', name: c('Digital Design & Editing', 'Digital Design & Editing', '数字设计与编辑'), learn: c('Desain dan editing dengan Photoshop dan Figma untuk karya visual.', 'Design and editing in Photoshop and Figma.', '用 Photoshop 和 Figma 做设计和编辑。') },
  eng_software: { id: 'eng_software', product: 'SPI Engineering', name: c('Software Engineering', 'Software Engineering', '软件工程'), learn: c('Membangun aplikasi lengkap seperti di industri: arsitektur, database, deployment.', 'Building complete, industry-style apps: architecture, databases, deployment.', '像业界一样构建完整应用：架构、数据库、部署。') },
  eng_ai: { id: 'eng_ai', product: 'SPI Engineering', name: c('Artificial Intelligence Engineering', 'Artificial Intelligence Engineering', '人工智能工程'), learn: c('Membangun sistem AI: model, API, dan aplikasi cerdas.', 'Building AI systems: models, APIs and intelligent apps.', '构建 AI 系统：模型、API 和智能应用。') },
  eng_data: { id: 'eng_data', product: 'SPI Engineering', name: c('Data Science Engineering', 'Data Science Engineering', '数据科学工程'), learn: c('Pipeline data, analisis, dan dashboard untuk keputusan nyata.', 'Data pipelines, analysis and dashboards for real decisions.', '数据管道、分析和仪表盘，支持真实决策。') },
  eng_ml: { id: 'eng_ml', product: 'SPI Engineering', name: c('Machine Learning Engineering', 'Machine Learning Engineering', '机器学习工程'), learn: c('Melatih dan menguji model machine learning, termasuk computer vision.', 'Training and testing machine-learning models, including computer vision.', '训练和测试机器学习模型，包括计算机视觉。') },
  ins_extra: { id: 'ins_extra', product: 'SPI InSchool', name: c('Ekstrakurikuler Coding & Robotik', 'Coding & Robotics Extracurricular', '编程与机器人课外活动'), learn: c('Kelas ekskul terjadwal di sekolah, dengan mentor SPI dan proyek akhir.', 'Scheduled after-school classes with SPI mentors and a final project.', '在学校定期开设的课外课，由 SPI 导师带领并完成期末项目。') },
  ins_curriculum: { id: 'ins_curriculum', product: 'SPI InSchool', name: c('Kurikulum Koding & AI di kelas', 'In-class Coding & AI curriculum', '课堂编程与 AI 课程'), learn: c('Materi Koding dan Kecerdasan Artifisial per jenjang, lengkap dengan asesmen.', 'Coding and AI lessons per grade, with assessment.', '按年级设计的编程与人工智能课程，含评估。') },
  ins_teacher: { id: 'ins_teacher', product: 'SPI InSchool', name: c('Pelatihan Guru', 'Teacher Training', '教师培训'), learn: c('Guru dilatih mengajar computational thinking, coding, dan AI.', 'Teachers trained to teach computational thinking, coding and AI.', '培训教师教授计算思维、编程和 AI。') },
  ins_lab: { id: 'ins_lab', product: 'SPI InSchool', name: c('Lab Robotik & Teknologi Sekolah', 'School Robotics & Tech Lab', '学校机器人与科技实验室'), learn: c('Perencanaan lab, perangkat, dan program pemakaiannya.', 'Lab planning, equipment and a programme to use it.', '实验室规划、设备和使用方案。') },
};

/* ------------------------------------------------------------------ questions */

const FOCUS: Record<Interest, Option[]> = {
  game: [
    { value: 'play_design', label: c('Merancang aturan dan level permainan', 'Designing rules and levels', '设计游戏规则和关卡') },
    { value: 'story', label: c('Cerita dan animasi interaktif', 'Interactive stories and animation', '互动故事和动画') },
    { value: 'build_real_game', label: c('Game yang bisa dimainkan orang lain di HP atau web', 'A game others can play on phone or web', '别人能在手机或网页上玩的游戏') },
    { value: 'game_art', label: c('Desain karakter dan tampilan game', 'Characters and game visuals', '角色和游戏画面设计') },
  ],
  coding: [
    { value: 'apps', label: c('Membuat aplikasi HP', 'Making phone apps', '做手机应用') },
    { value: 'web', label: c('Membuat website', 'Making websites', '做网站') },
    { value: 'python_logic', label: c('Logika, soal, dan olimpiade/kompetisi', 'Logic puzzles and olympiad/competitions', '逻辑题和竞赛') },
    { value: 'automation', label: c('Mengotomatiskan tugas yang membosankan', 'Automating boring tasks', '自动化无聊的任务') },
  ],
  ai: [
    { value: 'use_ai', label: c('Memakai AI untuk belajar atau bekerja', 'Using AI to study or work', '用 AI 学习或工作') },
    { value: 'make_ai_app', label: c('Membuat aplikasi yang memakai AI', 'Building apps that use AI', '制作使用 AI 的应用') },
    { value: 'data', label: c('Data, grafik, dan prediksi', 'Data, charts and predictions', '数据、图表和预测') },
    { value: 'vision', label: c('AI yang mengenali gambar atau suara', 'AI that recognises images or sound', '能识别图像或声音的 AI') },
  ],
  robotics: [
    { value: 'build_robot', label: c('Merakit dan menggerakkan robot', 'Building and moving robots', '搭建并让机器人动起来') },
    { value: 'sensors', label: c('Sensor dan alat pintar (rumah pintar, IoT)', 'Sensors and smart devices (IoT)', '传感器和智能设备（物联网）') },
    { value: 'competition', label: c('Ikut lomba robot', 'Robot competitions', '机器人比赛') },
    { value: 'lego', label: c('Bermain balok dan merakit (Lego)', 'Building blocks (Lego)', '积木搭建（乐高）') },
  ],
};

const EVIDENCE: Record<Interest, Copy[]> = {
  game: [c('Baru bermain game, belum pernah membuat', 'I only play games', '只玩过游戏'), c('Mengikuti tutorial game di Scratch/Code.org', 'Followed a Scratch/Code.org game tutorial', '跟着教程做过 Scratch/Code.org 游戏'), c('Membuat game sendiri dengan blok (Scratch, Roblox/Minecraft editor)', 'Made my own block-based game (Scratch, Roblox/Minecraft editors)', '用积木自己做过游戏（Scratch、Roblox/Minecraft 编辑器）'), c('Membuat game dengan kode teks (Python, JavaScript, Lua)', 'Made a game in text code (Python, JavaScript, Lua)', '用文本代码做过游戏（Python、JavaScript、Lua）'), c('Game lengkap yang sudah dimainkan orang lain', 'A complete game other people have played', '做过别人玩过的完整游戏')],
  coding: [c('Belum pernah membuat program', 'Never made a program', '从没写过程序'), c('Mencoba beberapa pelajaran blok (Scratch/Code.org)', 'Tried a few block lessons (Scratch/Code.org)', '试过几节积木课（Scratch/Code.org）'), c('Membuat proyek sendiri dengan blok', 'Made my own block projects', '用积木做过自己的项目'), c('Menulis program teks sederhana (Python/JavaScript)', 'Wrote simple text programs (Python/JavaScript)', '写过简单的文本程序（Python/JavaScript）'), c('Aplikasi atau website lengkap yang dipakai orang', 'A complete app or website people use', '做过别人在用的完整应用或网站')],
  ai: [c('Baru memakai AI seperti ChatGPT', 'Only used AI like ChatGPT', '只用过 ChatGPT 之类的 AI'), c('Mencoba alat AI kreatif (gambar, suara)', 'Tried creative AI tools (images, voice)', '试过创意 AI 工具（图像、声音）'), c('Membuat proyek AI dengan blok (Teachable Machine, App Inventor)', 'Made a block-based AI project (Teachable Machine, App Inventor)', '用积木做过 AI 项目（Teachable Machine、App Inventor）'), c('Menulis kode Python untuk data atau AI', 'Wrote Python for data or AI', '写过用于数据或 AI 的 Python'), c('Melatih model sendiri atau membuat aplikasi AI lengkap', 'Trained my own model or built a full AI app', '训练过自己的模型或做过完整的 AI 应用')],
  robotics: [c('Belum pernah merakit robot', 'Never built a robot', '没搭过机器人'), c('Merakit robot/Lego mengikuti petunjuk', 'Built a robot/Lego set from instructions', '按说明书搭过机器人/乐高'), c('Memprogram robot dengan blok (mBlock, Lego Spike)', 'Programmed a robot with blocks (mBlock, Lego Spike)', '用积木编程过机器人（mBlock、Lego Spike）'), c('Memprogram Arduino dengan kode (C++/Python)', 'Programmed Arduino in code (C++/Python)', '用代码编程过 Arduino（C++/Python）'), c('Robot atau alat IoT buatan sendiri dengan sensor', 'My own robot or IoT device with sensors', '自己做过带传感器的机器人或物联网设备')],
};

const Q_WHO: Question = {
  id: 'who',
  prompt: c('Siapa yang akan belajar?', 'Who will be learning?', '谁来学习？'),
  options: [
    { value: 'child', label: c('Anak saya (usia 4–12 tahun)', 'My child (aged 4–12)', '我的孩子（4–12 岁）') },
    { value: 'teen', label: c('Pelajar SMP atau SMA (13–18 tahun)', 'A middle or high school student (13–18)', '初中或高中生（13–18 岁）') },
    { value: 'adult', label: c('Mahasiswa, profesional, atau orang dewasa', 'University student, professional or adult', '大学生、职场人士或成人') },
    { value: 'school', label: c('Sekolah atau guru (untuk siswa di sekolah)', 'A school or teacher (for students at school)', '学校或教师（为在校学生）') },
  ],
};

const ageQuestion = (who: string): Question => ({
  id: 'age',
  prompt: c('Berapa usianya?', 'How old?', '年龄多大？'),
  options: who === 'teen'
    ? [{ value: '13-15', label: c('13–15 tahun (SMP)', '13–15 (middle school)', '13–15 岁（初中）') }, { value: '16-18', label: c('16–18 tahun (SMA/SMK)', '16–18 (high school)', '16–18 岁（高中）') }]
    : [{ value: '4-6', label: c('4–6 tahun (TK)', '4–6 (kindergarten)', '4–6 岁（幼儿园）') }, { value: '7-9', label: c('7–9 tahun (SD kelas 1–3)', '7–9 (grades 1–3)', '7–9 岁（小学 1–3 年级）') }, { value: '10-12', label: c('10–12 tahun (SD kelas 4–6)', '10–12 (grades 4–6)', '10–12 岁（小学 4–6 年级）') }],
});

const Q_EXPERIENCE: Question = {
  id: 'experience',
  prompt: c('Seberapa jauh pengalaman coding-nya sejauh ini?', 'How much coding experience so far?', '到目前为止有多少编程经验？'),
  options: [
    { value: '0', label: c('Belum pernah sama sekali', 'None at all', '完全没有') },
    { value: '1', label: c('Pernah mencoba coding blok beberapa kali', 'Tried block coding a few times', '试过几次积木编程') },
    { value: '2', label: c('Rutin coding blok dan membuat proyek sendiri', 'Regular block coding, own projects', '经常用积木编程并做自己的项目') },
    { value: '3', label: c('Sudah menulis kode teks (Python, JavaScript, C++)', 'Already writes text code (Python, JavaScript, C++)', '已经会写文本代码（Python、JavaScript、C++）') },
    { value: '4', label: c('Membuat proyek lengkap dengan kode teks', 'Builds complete projects in text code', '能用文本代码完成完整项目') },
  ],
};

const Q_CHECK_BASIC: Question = {
  id: 'check_basic',
  prompt: c('Tantangan kecil: robot menjalankan "ulangi 3 kali [maju 2 langkah]". Berapa langkah robot maju?', 'Quick challenge: a robot runs "repeat 3 times [move 2 steps]". How many steps does it move?', '小挑战：机器人执行"重复 3 次 [前进 2 步]"。机器人一共前进几步？'),
  help: c('Kerjakan sendiri tanpa bantuan, supaya rekomendasinya tepat.', 'Answer without help, so the advice fits.', '请独立作答，推荐才会准确。'),
  options: [{ value: '2', label: c('2', '2', '2') }, { value: '5', label: c('5', '5', '5') }, { value: '6', label: c('6', '6', '6') }, { value: 'unsure', label: c('Belum tahu', 'Not sure', '不确定') }],
};

const Q_CHECK_TEXT: Question = {
  id: 'check_text',
  prompt: c('Tantangan kode: x = 2, lalu "for i in range(3): x = x * 2". Berapa nilai x di akhir?', 'Code challenge: x = 2, then "for i in range(3): x = x * 2". What is x at the end?', '代码挑战：x = 2，然后 "for i in range(3): x = x * 2"。最后 x 是多少？'),
  help: c('Kerjakan tanpa menjalankan kode.', 'Work it out without running the code.', '请不要运行代码，直接推算。'),
  options: [{ value: '8', label: c('8', '8', '8') }, { value: '12', label: c('12', '12', '12') }, { value: '16', label: c('16', '16', '16') }, { value: 'unsure', label: c('Belum tahu', 'Not sure', '不确定') }],
};

const goalQuestion = (who: string): Question => ({
  id: 'goal',
  prompt: c('Apa tujuan utama belajar?', 'What is the main goal?', '学习的主要目标是什么？'),
  options: [
    { value: 'fun', label: c('Senang berkarya dan kreatif', 'Enjoy creating and being creative', '享受创作、发挥创意') },
    { value: 'school', label: c('Logika lebih kuat dan membantu sekolah', 'Stronger logic that helps at school', '更强的逻辑，帮助学业') },
    { value: 'compete', label: c('Ikut lomba atau olimpiade', 'Competitions or olympiads', '参加比赛或奥赛') },
    ...(who === 'child' ? [] : [{ value: 'career', label: c('Portofolio, kuliah, atau karier di teknologi', 'Portfolio, university or a tech career', '作品集、升学或科技职业') }]),
    ...(who === 'child' ? [] : [{ value: 'productivity', label: c('Lebih produktif belajar/kerja dengan AI dan software', 'More productive study/work with AI and software', '借助 AI 和软件更高效地学习/工作') }]),
  ],
});

const Q_TIME: Question = {
  id: 'time',
  prompt: c('Berapa banyak waktu yang tersedia?', 'How much time is available?', '能投入多少时间？'),
  options: [
    { value: 'weekly', label: c('Sekali seminggu, santai', 'Once a week, relaxed', '每周一次，轻松') },
    { value: 'twice', label: c('Dua kali seminggu atau lebih', 'Twice a week or more', '每周两次或更多') },
    { value: 'intensive', label: c('Intensif beberapa hari (misalnya saat liburan)', 'Intensive for a few days (e.g. school holidays)', '集中几天（例如假期）') },
  ],
};

const Q_SUPPORT: Question = {
  id: 'support',
  prompt: c('Saat menemui kesulitan, biasanya…', 'When stuck, usually…', '遇到困难时，通常会…'),
  options: [
    { value: 'guided', label: c('Perlu dipandu langkah demi langkah', 'Needs step-by-step guidance', '需要一步步引导') },
    { value: 'balanced', label: c('Mencoba dulu, lalu bertanya', 'Tries first, then asks', '先尝试，再提问') },
    { value: 'independent', label: c('Mencari solusi sendiri sampai ketemu', 'Searches for the fix alone until it works', '自己找方法直到解决') },
  ],
};

const Q_MODE: Question = {
  id: 'mode',
  prompt: c('Lebih nyaman belajar di mana?', 'Where would learning work best?', '更喜欢在哪里学习？'),
  options: [
    { value: 'offline', label: c('Di cabang SPI (tatap muka)', 'At an SPI branch (in person)', '在 SPI 分校（面授）') },
    { value: 'online', label: c('Online dari rumah', 'Online from home', '在家上网课') },
    { value: 'either', label: c('Keduanya bisa', 'Either is fine', '都可以') },
  ],
};

const Q_SCHOOL_LEVEL: Question = {
  id: 'school_level',
  prompt: c('Jenjang sekolahnya?', 'Which school level?', '学校的学段？'),
  options: [
    { value: 'tk_sd', label: c('TK atau SD', 'Kindergarten or primary', '幼儿园或小学') },
    { value: 'smp', label: c('SMP', 'Middle school', '初中') },
    { value: 'sma', label: c('SMA atau SMK', 'High school or vocational', '高中或职高') },
    { value: 'mixed', label: c('Beberapa jenjang (yayasan)', 'Several levels (foundation)', '多个学段（教育集团）') },
  ],
};

const Q_SCHOOL_NEED: Question = {
  id: 'school_need',
  prompt: c('Apa yang paling dibutuhkan sekolah?', 'What does the school need most?', '学校最需要什么？'),
  options: [
    { value: 'extra', label: c('Ekstrakurikuler coding atau robotik', 'A coding or robotics extracurricular', '编程或机器人课外活动') },
    { value: 'curriculum', label: c('Mata pelajaran Koding & AI di kelas', 'Coding & AI lessons in class', '课堂上的编程与 AI 课程') },
    { value: 'teacher', label: c('Pelatihan guru', 'Teacher training', '教师培训') },
    { value: 'lab', label: c('Membangun lab robotik/teknologi', 'Setting up a robotics/tech lab', '建设机器人/科技实验室') },
  ],
};

/** The next question to ask, or null when there is enough to decide. Questions depend on earlier answers. */
export function nextQuestion(interest: Interest, a: Answers): Question | null {
  if (!a.who) return Q_WHO;
  if (a.who === 'school') {
    if (!a.school_level) return Q_SCHOOL_LEVEL;
    if (!a.school_need) return Q_SCHOOL_NEED;
    return null;
  }
  if ((a.who === 'child' || a.who === 'teen') && !a.age) return ageQuestion(a.who);
  const preschool = a.age === '4-6';
  if (!a.focus) return { id: 'focus', prompt: c('Bagian mana yang paling menarik?', 'Which part is most exciting?', '哪个部分最吸引人？'), options: FOCUS[interest] };
  if (preschool) {
    if (!a.time) return Q_TIME;
    if (!a.mode) return Q_MODE;
    return null;
  }
  if (!a.experience) return Q_EXPERIENCE;
  const exp = Number(a.experience);
  if (exp >= 1 && !a.evidence) {
    return {
      id: 'evidence',
      prompt: c('Karya paling sulit yang pernah dibuat?', 'The hardest thing made so far?', '目前做过最难的作品是？'),
      options: EVIDENCE[interest].map((label, i) => ({ value: String(i), label })),
    };
  }
  if (exp >= 1 && !a.check_basic) return Q_CHECK_BASIC;
  if (exp >= 3 && a.check_basic === '6' && !a.check_text) return Q_CHECK_TEXT;
  if (!a.goal) return goalQuestion(a.who);
  if (!a.support) return Q_SUPPORT;
  if (!a.time) return Q_TIME;
  if (!a.mode) return Q_MODE;
  return null;
}

/** Upper bound on the number of questions, for the progress bar. */
export function plannedCount(a: Answers): number {
  if (a.who === 'school') return 3;
  if (a.age === '4-6') return 5;
  const exp = Number(a.experience ?? 0);
  return (a.who === 'adult' ? 1 : 2) + 2 + (exp >= 1 ? 2 : 0) + (exp >= 3 ? 1 : 0) + 4;
}

/* ------------------------------------------------------------------ the decision */

export interface Recommendation {
  product: Product;
  start: CourseId;
  next: CourseId[];
  alternative?: CourseId;
  /** 0–100: how well the answers agree with each other and with the placement. */
  confidence: number;
  /** Verified level 0–4 after the checks. */
  level: number;
  reasons: Copy[];
  notes: Copy[];
  /** True when the SPI team should confirm the starting point in a short consultation. */
  consult: boolean;
}

const CORE_ORDER: CourseId[] = ['preschool', 'block', 'robotics', 'mobile', 'ai_appinv', 'python', 'web', 'iot', 'data'];
const TRACK: Record<Interest, CourseId[]> = {
  game: ['block', 'mobile', 'python', 'web'],
  coding: ['block', 'mobile', 'python', 'web', 'data'],
  ai: ['block', 'ai_appinv', 'python', 'data'],
  robotics: ['block', 'robotics', 'iot', 'python'],
};

/** Verified level: self-report, cross-checked with the hardest project and the puzzles. */
export function verifiedLevel(a: Answers): { level: number; verified: boolean; overclaim: boolean } {
  const claimed = Number(a.experience ?? 0);
  if (claimed === 0) return { level: 0, verified: false, overclaim: false };
  const evidence = a.evidence !== undefined ? Number(a.evidence) : claimed;
  // The hardest project is the stronger signal: a claim more than one step above it is not trusted.
  let level = Math.min(claimed, evidence + 1);
  let overclaim = level < claimed;
  let verified = false;
  if (a.check_basic && a.check_basic !== '6') {
    level = Math.min(level, 1);
    overclaim = overclaim || claimed > 1;
  } else if (a.check_basic === '6') {
    verified = level <= 2;
  }
  if (claimed >= 3) {
    if (a.check_text === '16') verified = true;
    else if (a.check_text) { level = Math.min(level, 2); overclaim = true; }
  }
  return { level, verified, overclaim };
}

const nextAfter = (start: CourseId, interest: Interest, maxIndex: number): CourseId[] => {
  const track = TRACK[interest];
  const pos = track.indexOf(start);
  const pool = pos >= 0 ? track.slice(pos + 1) : CORE_ORDER.slice(CORE_ORDER.indexOf(start) + 1);
  return pool.filter((id) => CORE_ORDER.indexOf(id) <= maxIndex && id !== start).slice(0, 2);
};

const coreStart = (interest: Interest, focus: string, level: number, age: string): CourseId => {
  const young = age === '7-9';
  const teen = age === '13-15' || age === '16-18';
  if (level <= 1) {
    if (interest === 'robotics') return young && level === 0 ? 'block' : 'robotics';
    if (!teen) {
      if (interest === 'ai' && level === 1 && !young) return 'ai_appinv';
      if (interest === 'coding' && focus === 'apps' && level === 1 && !young) return 'mobile';
      return 'block';
    }
    // Teenagers can start straight with text programming or AI with App Inventor.
    if (interest === 'ai') return focus === 'data' ? 'python' : 'ai_appinv';
    if (interest === 'coding' && focus === 'web') return 'web';
    if (interest === 'coding' && focus === 'apps') return 'mobile';
    return 'python';
  }
  if (level === 2) {
    if (young) {
      if (interest === 'robotics') return 'robotics';
      if (interest === 'ai') return 'ai_appinv';
      return 'mobile';
    }
    if (interest === 'robotics') return focus === 'sensors' ? 'iot' : 'robotics';
    if (interest === 'ai') return focus === 'data' ? 'python' : 'ai_appinv';
    if (interest === 'coding') return focus === 'web' ? 'web' : focus === 'apps' ? 'mobile' : 'python';
    return focus === 'build_real_game' ? 'mobile' : 'python';
  }
  // level 3–4: already writes text code
  if (young) return interest === 'robotics' ? 'robotics' : interest === 'ai' ? 'ai_appinv' : 'mobile';
  if (interest === 'robotics') return 'iot';
  if (interest === 'ai') return focus === 'make_ai_app' || focus === 'vision' ? (level >= 4 ? 'data' : 'ai_appinv') : 'data';
  if (interest === 'coding') return focus === 'python_logic' || focus === 'automation' ? (level >= 4 ? 'data' : 'python') : 'web';
  return focus === 'play_design' && level === 3 ? 'python' : 'web';
};

const engineeringTrack = (interest: Interest, focus: string): CourseId => {
  if (interest === 'ai') return focus === 'data' ? 'eng_data' : focus === 'vision' ? 'eng_ml' : 'eng_ai';
  if (interest === 'robotics') return 'eng_ai';
  if (interest === 'coding' && focus === 'automation') return 'eng_data';
  return 'eng_software';
};

const labTrack = (interest: Interest, focus: string): CourseId => {
  if (interest === 'game' && (focus === 'game_art' || focus === 'story')) return 'lab_design';
  if (interest === 'coding' && focus === 'automation') return 'lab_office';
  if (interest === 'ai' || focus === 'use_ai') return 'lab_ai';
  return 'lab_ai';
};

const AGE_TEXT: Record<string, Copy> = {
  '4-6': c('usia 4–6 tahun', 'age 4–6', '4–6 岁'), '7-9': c('usia 7–9 tahun', 'age 7–9', '7–9 岁'), '10-12': c('usia 10–12 tahun', 'age 10–12', '10–12 岁'),
  '13-15': c('usia 13–15 tahun', 'age 13–15', '13–15 岁'), '16-18': c('usia 16–18 tahun', 'age 16–18', '16–18 岁'),
};
const LEVEL_TEXT: Copy[] = [
  c('belum pernah coding', 'no coding yet', '还没有编程经验'), c('baru mengenal coding blok', 'new to block coding', '刚接触积木编程'),
  c('sudah mandiri dengan coding blok', 'confident with block coding', '能独立使用积木编程'), c('sudah menulis kode teks', 'writes text code', '会写文本代码'),
  c('sudah membuat proyek lengkap dengan kode', 'builds complete projects in code', '能用代码完成完整项目'),
];
const TOPIC: Record<Interest, Copy> = { game: c('game', 'games', '游戏'), coding: c('coding', 'coding', '编程'), ai: c('AI', 'AI', 'AI'), robotics: c('robotik', 'robotics', '机器人') };
const fill = (t: Copy, f: (s: string, l: Lang) => string): Copy => ({ id: f(t.id, 'id'), en: f(t.en, 'en'), zh: f(t.zh, 'zh') });

export function recommend(interest: Interest, a: Answers): Recommendation {
  const reasons: Copy[] = [];
  const notes: Copy[] = [];
  const focus = a.focus ?? '';
  let confidence = 72;
  let consult = false;

  if (a.mode === 'offline' || a.mode === 'either') notes.push(c('Kelas tatap muka ada di cabang Jakarta Barat, Surabaya, Malang, Solo, dan Yogyakarta.', 'In-person classes run at the Jakarta Barat, Surabaya, Malang, Solo and Yogyakarta branches.', '面授课程在雅加达西区、泗水、玛琅、梭罗和日惹分校开设。'));
  if (a.mode === 'online') notes.push(c('Kelas ini bisa diikuti online dari rumah.', 'This class can be taken online from home.', '这门课可以在家上网课。'));
  if (a.time === 'intensive') notes.push(c('Ingin intensif? Lihat juga Holiday Program saat libur sekolah.', 'Want it intensive? See the Holiday Program during school breaks.', '想集中学习？可以看看假期的 Holiday Program。'));

  // Schools
  if (a.who === 'school') {
    const map: Record<string, CourseId> = { extra: 'ins_extra', curriculum: 'ins_curriculum', teacher: 'ins_teacher', lab: 'ins_lab' };
    const start = map[a.school_need ?? 'extra'] ?? 'ins_extra';
    const others = (['ins_extra', 'ins_curriculum', 'ins_teacher', 'ins_lab'] as CourseId[]).filter((id) => id !== start);
    reasons.push(c('Program untuk siswa di sekolah dijalankan lewat SPI InSchool, bukan kelas reguler.', 'Programs for students at school run through SPI InSchool, not regular classes.', '面向在校学生的项目通过 SPI InSchool 开展，而不是常规课程。'));
    reasons.push(c(`Kebutuhan utama: ${COURSES[start].name.id}.`, `Main need: ${COURSES[start].name.en}.`, `主要需求：${COURSES[start].name.zh}。`));
    if (a.school_level === 'tk_sd') notes.push(c('Untuk TK/SD, materi dimulai dari computational thinking dan coding blok.', 'For kindergarten/primary, lessons start with computational thinking and block coding.', '幼儿园/小学从计算思维和积木编程开始。'));
    return { product: 'SPI InSchool', start, next: others.slice(0, 2), confidence: 92, level: 0, reasons, notes, consult: true };
  }

  const { level, verified, overclaim } = verifiedLevel(a);
  const claimed = Number(a.experience ?? 0);
  if (verified) { confidence += 12; reasons.push(c('Jawaban tantangan benar, jadi level pengalamannya terkonfirmasi.', 'The challenge was answered correctly, so the experience level is confirmed.', '挑战题答对了，经验水平得到确认。')); }
  if (overclaim) { confidence -= 8; reasons.push(c('Titik mulai disesuaikan dengan hasil tantangan dan karya yang pernah dibuat, supaya tidak terlalu sulit di awal.', 'The starting point follows the challenge and past projects, so the start is not too hard.', '根据挑战结果和以往作品调整了起点，避免一开始太难。')); }
  if (a.support === 'guided' && level >= 3) confidence -= 6;

  // Preschool
  if (a.age === '4-6') {
    reasons.push(c('Untuk usia 4–6 tahun, SPI memulai dari Preschool: logika lewat balok, belum memakai layar.', 'For ages 4–6, SPI starts with Preschool: logic through blocks, no screens yet.', '4–6 岁从 Preschool 开始：用积木学逻辑，暂不使用屏幕。'));
    reasons.push(fill(c('Minat pada {t} tetap dipupuk lewat permainan bercerita dan merakit.', 'The interest in {t} is nurtured through story and building play.', '对{t}的兴趣会通过故事和搭建游戏来培养。'), (s, l) => s.replace('{t}', TOPIC[interest][l])));
    return { product: 'SPI Core', start: 'preschool', next: ['block', interest === 'robotics' ? 'robotics' : 'mobile'], confidence: 90, level: 0, reasons, notes, consult: false };
  }

  const age = a.age ?? 'adult';
  const isAdult = a.who === 'adult';
  const oldEnough = isAdult || age === '16-18' || (age === '13-15' && level >= 4);

  // SPI Lab: productivity goals, or adults who want to use (not build) technology
  if ((a.goal === 'productivity' && (isAdult || age === '13-15' || age === '16-18')) || (isAdult && focus === 'use_ai')) {
    const start = labTrack(interest, focus);
    reasons.push(c('Tujuannya memakai AI dan software agar lebih produktif, dan itulah fokus SPI Lab.', 'The goal is using AI and software to be more productive, which is what SPI Lab is for.', '目标是借助 AI 和软件提升效率，这正是 SPI Lab 的重点。'));
    const others = (['lab_ai', 'lab_office', 'lab_design'] as CourseId[]).filter((id) => id !== start);
    const alternative: CourseId = isAdult ? (level >= 3 ? engineeringTrack(interest, focus) : 'eng_software') : coreStart(interest, focus, level, age);
    if (a.goal !== 'productivity') confidence -= 6;
    return { product: 'SPI Lab', start, next: others, alternative, confidence: Math.min(94, confidence + 10), level, reasons, notes, consult: false };
  }

  // SPI Engineering: old enough, verified text-code level, and a goal that needs depth
  const deepGoal = a.goal === 'career' || a.goal === 'compete' || level >= 4;
  if (oldEnough && level >= 3 && (verified || isAdult && claimed >= 3 && !overclaim) && a.support !== 'guided' && deepGoal) {
    const start = engineeringTrack(interest, focus);
    reasons.push(c('Sudah terbukti mampu menulis kode teks, dan tujuannya butuh kedalaman tingkat industri.', 'Proven text-coding ability, and a goal that needs industry-level depth.', '已证明能写文本代码，目标需要行业级的深度。'));
    if (age === '13-15') { confidence -= 8; consult = true; notes.push(c('Untuk usia 13–15, tim SPI akan memastikan kesiapan lewat sesi konsultasi.', 'For ages 13–15, the SPI team confirms readiness in a consultation.', '13–15 岁的学员，SPI 团队会通过咨询确认是否准备好。')); }
    const others = (['eng_software', 'eng_ai', 'eng_data', 'eng_ml'] as CourseId[]).filter((id) => id !== start).slice(0, 2);
    return { product: 'SPI Engineering', start, next: others, alternative: coreStart(interest, focus, 4, age === 'adult' ? '16-18' : age), confidence: Math.min(95, confidence + 6), level, reasons, notes, consult };
  }

  // Adults who are not yet ready for Engineering and do not aim for productivity
  if (isAdult) {
    consult = true;
    const start = interest === 'game' && focus === 'game_art' ? 'lab_design' : interest === 'ai' && level < 2 ? 'lab_ai' : 'eng_software';
    reasons.push(level >= 3
      ? c('Sudah bisa coding, tetapi pilihan seri Engineering perlu dipastikan bersama mentor.', 'Can already code; the Engineering series should be confirmed with a mentor.', '已经会编程，具体的 Engineering 系列需要与导师确认。')
      : c('Untuk pemula dewasa, SPI menyesuaikan titik mulai dalam sesi konsultasi.', 'For adult beginners, SPI tailors the starting point in a consultation.', '成人初学者的起点会在咨询中量身确定。'));
    notes.push(c('Kelas dewasa dijadwalkan bersama tim SPI: hubungi kami untuk konsultasi gratis.', 'Adult classes are scheduled with the SPI team: contact us for a free consultation.', '成人课程需与 SPI 团队安排：欢迎免费咨询。'));
    return { product: COURSES[start].product, start, next: start === 'eng_software' ? ['eng_ai', 'eng_data'] : ['lab_ai', 'lab_office'].filter((x) => x !== start) as CourseId[], alternative: start === 'eng_software' ? 'lab_ai' : 'eng_software', confidence: Math.max(58, confidence - 10), level, reasons, notes, consult };
  }

  // SPI Core placement for children and teenagers
  const start = coreStart(interest, focus, level, age);
  const maxIndex = age === '7-9' ? CORE_ORDER.indexOf('ai_appinv') : CORE_ORDER.length - 1;
  const next = nextAfter(start, interest, maxIndex);
  reasons.push(fill(c('Untuk {age} yang {level}, kelas yang pas untuk mulai adalah {course}.', 'For {age} with {level}, the right class to start is {course}.', '对于{level}的{age}学员，最适合的起点是 {course}。'), (s, l) =>
    s.replace('{age}', AGE_TEXT[age]?.[l] ?? '').replace('{level}', LEVEL_TEXT[level][l]).replace('{course}', COURSES[start].name[l])));
  const focusLabel = FOCUS[interest].find((f) => f.value === focus)?.label;
  if (focusLabel) reasons.push(fill(c('Sesuai minat: "{f}".', 'Matches the interest: "{f}".', '符合兴趣："{f}"。'), (s, l) => s.replace('{f}', focusLabel[l])));
  if (age === '7-9' && claimed >= 3) reasons.push(c('Di usia 7–9 tahun, SPI tetap memakai kelas berbasis blok agar fondasinya kuat; materi teks menyusul.', 'At 7–9, SPI keeps to block-based classes for a strong foundation; text code comes next.', '7–9 岁仍以积木课程打好基础，之后再学文本代码。'));
  if (a.goal === 'compete') notes.push(c('Untuk lomba, mentor bisa menambahkan latihan soal dan proyek kompetisi.', 'For competitions, mentors can add practice problems and competition projects.', '针对比赛，导师可以增加练习题和比赛项目。'));
  if (a.support === 'guided') notes.push(c('Kelas dengan pendampingan mentor langkah demi langkah sangat disarankan.', 'Classes with step-by-step mentor guidance are recommended.', '建议选择有导师逐步指导的课程。'));
  if (a.time === 'weekly' && level === 0) notes.push(c('Sekali seminggu sudah cukup untuk mulai; konsistensi lebih penting dari durasi.', 'Once a week is enough to start; consistency matters more than hours.', '每周一次就足以开始；坚持比时长更重要。'));
  if (a.who === 'child' && (age === '7-9' || age === '10-12')) notes.push(c('Bonus untuk orang tua: ebook gratis "Berpikir Seperti Programmer" berisi 6 aktivitas tanpa komputer.', 'For parents: the free ebook "Berpikir Seperti Programmer" has 6 screen-free activities.', '给家长：免费电子书《Berpikir Seperti Programmer》包含 6 个不用电脑的活动。'));

  // Alternative: the neighbouring option that fits the answers next best
  let alternative: CourseId | undefined;
  if ((age === '13-15' || age === '16-18') && a.goal === 'productivity') alternative = labTrack(interest, focus);
  else if ((age === '16-18' || age === '13-15') && level >= 3) alternative = engineeringTrack(interest, focus);
  else {
    const otherTrack = interest === 'robotics' ? TRACK.coding : interest === 'ai' ? TRACK.coding : interest === 'game' ? TRACK.robotics : TRACK.ai;
    alternative = otherTrack.find((id) => id !== start && CORE_ORDER.indexOf(id) <= maxIndex && Math.abs(CORE_ORDER.indexOf(id) - CORE_ORDER.indexOf(start)) <= 3);
  }
  if (focusLabel && interest === 'game' && focus === 'game_art' && (age === '13-15' || age === '16-18')) alternative = 'lab_design';
  if (a.goal === 'career' && !oldEnough) notes.push(c('Jalur ini menyiapkan fondasi untuk SPI Engineering di usia yang lebih matang.', 'This path builds the foundation for SPI Engineering later on.', '这条路径为将来的 SPI Engineering 打基础。'));

  return { product: 'SPI Core', start, next, alternative, confidence: Math.max(55, Math.min(95, confidence + (focusLabel ? 4 : 0))), level, reasons, notes, consult };
}
