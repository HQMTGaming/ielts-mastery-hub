'use strict';

let BASE_VOCAB_DATA = [];
let VOCAB_DATA = [];

const ROOTS_DATA = [
  { cat: 'anglo', title: 'FORE-', meaning: 'Trước, phía trước (Beforehand, front)', examples: ['Forecast', 'Foresee', 'Foresight', 'Foremost'] },
  { cat: 'anglo', title: 'MIS-', meaning: 'Sai, xấu, nhầm lẫn (Bad, badly, wrong)', examples: ['Misbehave', 'Misfortune', 'Mislead', 'Mistrust'] },
  { cat: 'anglo', title: 'OVER-', meaning: 'Quá mức, vượt quá (Too, excessively, beyond)', examples: ['Overcome', 'Overlook', 'Overwhelmed', 'Overestimate'] },
  { cat: 'anglo', title: 'UN-', meaning: 'Không, ngược lại (Not, lack of, opposite)', examples: ['Unanimous', 'Unassuming', 'Unprecedented', 'Unwarranted'] },
  { cat: 'anglo', title: 'UNDER-', meaning: 'Dưới, không đủ (Beneath, lower, insufficient)', examples: ['Undermine', 'Underestimate', 'Underlying', 'Undergo'] },
  { cat: 'anglo', title: 'WITH-', meaning: 'Lùi lại, chống lại (Back, away, against)', examples: ['Withdraw', 'Withhold', 'Withstand'] },
  { cat: 'latin-prefix', title: 'AD-', meaning: 'Hướng tới, gần (To, toward, near)', examples: ['Adjacent', 'Adhere', 'Advocate', 'Adverse'] },
  { cat: 'latin-prefix', title: 'ANTE- / POST-', meaning: 'Trước (Before) / Sau (After)', examples: ['Antecedent', 'Postpone', 'Postscript', 'Posterior'] },
  { cat: 'latin-prefix', title: 'BENE- / MAL-', meaning: 'Tốt (Good, well) / Xấu (Bad, ill)', examples: ['Beneficial', 'Benevolent', 'Malicious', 'Malfunction'] },
  { cat: 'latin-prefix', title: 'CIRCUM-', meaning: 'Xung quanh (Around, round)', examples: ['Circumvent', 'Circumstance', 'Circumscribe'] },
  { cat: 'latin-prefix', title: 'CON- / CO- / COL-', meaning: 'Cùng nhau, hoàn toàn (Together, with)', examples: ['Concur', 'Concurrent', 'Collaborate', 'Coherent'] },
  { cat: 'latin-prefix', title: 'DE- / DIS-', meaning: 'Xuống, tách rời, ngược lại (Down, apart, opposite)', examples: ['Demolish', 'Deteriorate', 'Discontent', 'Discrepancy'] },
  { cat: 'latin-prefix', title: 'EX- / E-', meaning: 'Ra ngoài, trước đây (Out, former)', examples: ['Exonerate', 'Extemporaneous', 'Eradicate', 'Evade'] },
  { cat: 'latin-prefix', title: 'IN- / IL- / IM- / IR-', meaning: 'Không (Not) hoặc Vào trong (In, into)', examples: ['Illegible', 'Inadvertently', 'Impartial', 'Irrelevant'] },
  { cat: 'latin-prefix', title: 'INTER- / INTRA-', meaning: 'Giữa (Between) / Bên trong (Within)', examples: ['Intervene', 'Interim', 'Intramural', 'Intravenous'] },
  { cat: 'latin-prefix', title: 'PER- / PRE- / PRO-', meaning: 'Xuyên qua / Trước / Tiến về phía trước', examples: ['Permanent', 'Pervasive', 'Preclude', 'Prohibit'] },
  { cat: 'latin-root', title: 'AM, AMOR', meaning: 'Yêu thích, thân thiện (Love, friendliness)', examples: ['Amicable', 'Amorous', 'Enamored'] },
  { cat: 'latin-root', title: 'ANIM', meaning: 'Tâm trí, tinh thần (Mind, will, spirit)', examples: ['Unanimous', 'Animosity', 'Magnanimous'] },
  { cat: 'latin-root', title: 'FIN', meaning: 'Kết thúc, giới hạn (End, boundary, limit)', examples: ['Finite', 'Infinite', 'Confine', 'Definitive'] },
  { cat: 'latin-root', title: 'FLU, FLUC, FLUX', meaning: 'Chảy, trôi (Flow)', examples: ['Fluctuate', 'Fluent', 'Affluent', 'Influx'] },
  { cat: 'latin-root', title: 'GEN, GENER', meaning: 'Sinh ra, chủng loại (Birth, kind, class)', examples: ['Generate', 'Homogeneous', 'Indigenous', 'Degenerate'] },
  { cat: 'latin-root', title: 'LUC, LUM', meaning: 'Ánh sáng (Light)', examples: ['Lucid', 'Illuminate', 'Elucidate'] },
  { cat: 'latin-root', title: 'MAN, MANU', meaning: 'Bàn tay (Hand)', examples: ['Manual', 'Manipulate', 'Manuscript', 'Emancipate'] },
  { cat: 'latin-root', title: 'PEND, PENS', meaning: 'Treo, cân nhắc (Hang, weigh)', examples: ['Suspend', 'Impending', 'Compensate', 'Indispensable'] },
  { cat: 'latin-root', title: 'SCRIB, SCRIPT', meaning: 'Viết (Write)', examples: ['Circumscribe', 'Prescribe', 'Inscribe', 'Transcript'] },
  { cat: 'latin-root', title: 'SOLV, SOLUT', meaning: 'Nới lỏng, giải quyết (Loosen)', examples: ['Resolve', 'Dissolve', 'Absolve', 'Resolute'] },
  { cat: 'latin-root', title: 'VER, VERI', meaning: 'Sự thật (True, truth)', examples: ['Verify', 'Verdict', 'Veracity'] },
  { cat: 'latin-root', title: 'VID, VIS', meaning: 'Nhìn, thấy (See, look, sight)', examples: ['Evident', 'Improvise', 'Supervise', 'Visible'] },
  { cat: 'greek', title: 'AUT, AUTO', meaning: 'Tự thân (Self)', examples: ['Authentic', 'Autonomous', 'Autobiography'] },
  { cat: 'greek', title: 'CHRON, CHRONO', meaning: 'Thời gian (Time)', examples: ['Chronic', 'Chronological', 'Synchronize'] },
  { cat: 'greek', title: 'DEM, DEMO / CRACY', meaning: 'Nhân dân (People) / Chính quyền (Government)', examples: ['Democracy', 'Demographic', 'Epidemic', 'Bureaucracy'] },
  { cat: 'greek', title: 'PAN, PANTO', meaning: 'Tất cả, toàn thể (All, complete)', examples: ['Panacea', 'Pandemic', 'Panorama'] },
  { cat: 'greek', title: 'ORTHO / PED', meaning: 'Thẳng, đúng (Straight) / Trẻ em (Child)', examples: ['Orthodox', 'Pediatrician', 'Pedagogy'] },
  { cat: 'greek', title: 'GRAM, GRAPH', meaning: 'Chữ viết, vẽ (Letter, writing)', examples: ['Graphic', 'Monograph', 'Diagram'] },
  { cat: 'greek', title: 'THERM, THERMO / METER', meaning: 'Nhiệt (Heat) / Đo lường (Measure)', examples: ['Thermometer', 'Thermal', 'Perimeter', 'Symmetry'] },
  { cat: 'greek', title: 'PROT, PROTO / ANT, ANTI', meaning: 'Đầu tiên (First) / Chống lại (Against)', examples: ['Protocol', 'Prototype', 'Antagonist', 'Antidote'] }
];

const IDIOMS_DATA = [
  { idiom: 'A blessing in disguise', vi: 'Trong cái rủi có cái may', ex: 'Losing that job was a blessing in disguise.' },
  { idiom: 'Hit the nail on the head', vi: 'Nói trúng trọng tâm vấn đề', ex: 'Your analysis really hit the nail on the head.' },
  { idiom: 'Once in a blue moon', vi: 'Rất hiếm khi xảy ra', ex: 'We meet up once in a blue moon.' },
  { idiom: 'Burn the midnight oil', vi: 'Thức khuya làm việc / học bài', ex: 'She had to burn the midnight oil before the IELTS exam.' },
  { idiom: 'Cut corners', vi: 'Làm ẩu, cắt xén cho nhanh', ex: 'Never cut corners when building safety systems.' },
  { idiom: 'Go the extra mile', vi: 'Nỗ lực vượt mong đợi', ex: 'Great teachers always go the extra mile for students.' },
  { idiom: 'On the same page', vi: 'Cùng chung quan điểm, hiểu nhau', ex: 'Let us make sure everyone is on the same page.' }
];

const IRREGULAR_VERBS = [
  ['be', 'was/were', 'been', 'thì, là, ở'],
  ['begin', 'began', 'begun', 'bắt đầu'],
  ['break', 'broke', 'broken', 'làm vỡ'],
  ['bring', 'brought', 'brought', 'mang lại'],
  ['build', 'built', 'built', 'xây dựng'],
  ['choose', 'chose', 'chosen', 'chọn lựa'],
  ['come', 'came', 'come', 'đến'],
  ['do', 'did', 'done', 'làm'],
  ['draw', 'drew', 'drawn', 'vẽ, rút ra'],
  ['drive', 'drove', 'driven', 'lái xe'],
  ['eat', 'ate', 'eaten', 'ăn'],
  ['fall', 'fell', 'fallen', 'ngã, giảm'],
  ['find', 'found', 'found', 'tìm thấy'],
  ['forget', 'forgot', 'forgotten', 'quên'],
  ['give', 'gave', 'given', 'cho, tặng'],
  ['go', 'went', 'gone', 'đi'],
  ['grow', 'grew', 'grown', 'phát triển, mọc'],
  ['have', 'had', 'had', 'có'],
  ['keep', 'kept', 'kept', 'giữ'],
  ['know', 'knew', 'known', 'biết'],
  ['lead', 'led', 'led', 'dẫn dắt'],
  ['make', 'made', 'made', 'tạo ra, làm'],
  ['read', 'read', 'read', 'đọc'],
  ['rise', 'rose', 'risen', 'tăng lên, mọc'],
  ['see', 'saw', 'seen', 'nhìn thấy'],
  ['speak', 'spoke', 'spoken', 'nói'],
  ['take', 'took', 'taken', 'lấy, cầm'],
  ['teach', 'taught', 'taught', 'dạy học'],
  ['think', 'thought', 'thought', 'suy nghĩ'],
  ['understand', 'understood', 'understood', 'hiểu'],
  ['write', 'wrote', 'written', 'viết']
];

const THIRTY_DAYS = [
  { day: 1, title: 'Present simple tense (Thì Hiện tại đơn)', type: 'Grammar' },
  { day: 2, title: 'Present continuous tense (Thì Hiện tại tiếp diễn)', type: 'Grammar' },
  { day: 3, title: 'Present perfect tense (Thì Hiện tại hoàn thành)', type: 'Grammar' },
  { day: 4, title: 'Past simple tense (Thì Quá khứ đơn)', type: 'Grammar' },
  { day: 5, title: 'Past continuous tense (Thì Quá khứ tiếp diễn)', type: 'Grammar' },
  { day: 6, title: 'Past perfect tense (Thì Quá khứ hoàn thành)', type: 'Grammar' },
  { day: 7, title: 'Future simple tense (Thì Tương lai đơn)', type: 'Grammar' },
  { day: 8, title: 'Near future tense (Thì Tương lai gần)', type: 'Grammar' },
  { day: 9, title: 'Verbs (Động từ)', type: 'Grammar' },
  { day: 10, title: 'Nouns (Danh từ)', type: 'Grammar' },
  { day: 11, title: 'Articles (Mạo từ)', type: 'Grammar' },
  { day: 12, title: 'Pronouns, determiners (Đại từ, từ hạn định)', type: 'Grammar' },
  { day: 13, title: 'Adjectives (Tính từ)', type: 'Grammar' },
  { day: 14, title: 'Subject–Verb agreement (1)', type: 'Grammar' },
  { day: 15, title: 'Subject–Verb agreement (2)', type: 'Grammar' },
  { day: 16, title: 'Passive Voices (Câu bị động)', type: 'Grammar' },
  { day: 17, title: 'Relative clause (Mệnh đề quan hệ)', type: 'Grammar' },
  { day: 18, title: 'Conjunctions (Liên từ)', type: 'Grammar' },
  { day: 19, title: 'Conditional sentence (Câu điều kiện)', type: 'Grammar' },
  { day: 20, title: 'Prepositions (Giới từ)', type: 'Grammar' },
  { day: 21, title: 'People (Con người)', type: 'Topic Vocab' },
  { day: 22, title: 'Lifestyle (Lối sống)', type: 'Topic Vocab' },
  { day: 23, title: 'Communication (Giao tiếp)', type: 'Topic Vocab' },
  { day: 24, title: 'History, Art, Culture (Lịch sử, Nghệ thuật, Văn hóa)', type: 'Topic Vocab' },
  { day: 25, title: 'Entertainment, Art, Sports, Media', type: 'Topic Vocab' },
  { day: 26, title: 'Travel (Du lịch)', type: 'Topic Vocab' },
  { day: 27, title: 'Shopping and consumerism (Mua sắm & Tiêu dùng)', type: 'Topic Vocab' },
  { day: 28, title: 'Environment (Môi trường)', type: 'Topic Vocab' },
  { day: 29, title: 'Law & Crime (Luật pháp & Tội phạm)', type: 'Topic Vocab' },
  { day: 30, title: 'Media (Truyền thông)', type: 'Topic Vocab' }
];

const GRAMMAR_QUIZZES = {
  B1: [
    { q: 'She _____ to the library every Tuesday afternoon.', opts: ['go', 'goes', 'is going', 'went'], ans: 'goes', exp: 'Thói quen lặp đi lặp lại ở hiện tại dùng Hiện tại đơn (goes).' },
    { q: 'While I _____ dinner, the phone rang.', opts: ['cooked', 'was cooking', 'am cooking', 'have cooked'], ans: 'was cooking', exp: 'Hành động đang diễn ra trong quá khứ (was cooking) bị hành động khác xen vào.' },
    { q: 'We have lived in Hanoi _____ 2018.', opts: ['for', 'since', 'during', 'from'], ans: 'since', exp: 'Since + mốc thời gian (2018) trong thì Hiện tại hoàn thành.' },
    { q: 'This book is _____ than the one I read last week.', opts: ['interesting', 'more interesting', 'most interesting', 'interestinger'], ans: 'more interesting', exp: 'So sánh hơn với tính từ dài dùng more + adj.' }
  ],
  B2: [
    { q: 'The new policy _____ by the committee next Monday.', opts: ['will announce', 'will be announced', 'is announcing', 'announced'], ans: 'will be announced', exp: 'Câu bị động ở thì Tương lai đơn: will + be + V3/ed.' },
    { q: 'If I _____ earlier, I wouldn’t have missed the flight.', opts: ['left', 'had left', 'would leave', 'leave'], ans: 'had left', exp: 'Câu điều kiện loại 3 (giả định trái quá khứ): If + S + had + V3/ed.' },
    { q: 'The number of students enrolling in IELTS courses _____ increasing rapidly.', opts: ['are', 'is', 'were', 'have been'], ans: 'is', exp: '"The number of + N số nhiều" luôn đi với động từ số ít (is).' },
    { q: 'Despite _____ hard, he could not solve the problem.', opts: ['try', 'tried', 'trying', 'to try'], ans: 'trying', exp: 'Despite / In spite of + V-ing hoặc cụm danh từ.' }
  ],
  'C1-C2': [
    { q: 'Not until the report was published _____ the severity of the crisis.', opts: ['did the public realize', 'the public realized', 'realized the public', 'was the public realize'], ans: 'did the public realize', exp: 'Đảo ngữ với Not until ở đầu câu: Not until + mệnh đề + trợ động từ + S + V.' },
    { q: 'Had the government enacted stricter laws, pollution _____ mitigated.', opts: ['would be', 'would have been', 'will be', 'had been'], ans: 'would have been', exp: 'Đảo ngữ điều kiện loại 3: Had + S + V3, S + would have + V3.' },
    { q: 'Scarcely _____ the room when the alarm went off.', opts: ['had he entered', 'he had entered', 'did he enter', 'entered he'], ans: 'had he entered', exp: 'Cấu trúc đảo ngữ Scarcely + had + S + V3 + when + S + V2.' },
    { q: 'The phenomenon, _____ scientists have studied for decades, remains enigmatic.', opts: ['which', 'that', 'what', 'whom'], ans: 'which', exp: 'Mệnh đề quan hệ không xác định (có dấu phẩy) không dùng "that", dùng "which".' }
  ]
};

const PLACEMENT_QS = [
  { q: '1. Choose the synonym of "Mitigate":', opts: ['Aggravate', 'Lessen', 'Ignore', 'Postpone'], ans: 'Lessen' },
  { q: '2. If she _____ harder, she would pass the exam.', opts: ['studies', 'studied', 'had studied', 'study'], ans: 'studied' },
  { q: '3. Choose the correct meaning of "Unanimous":', opts: ['Của một người', 'Nhất trí hoàn toàn', 'Không công bằng', 'Bất thường'], ans: 'Nhất trí hoàn toàn' },
  { q: '4. Neither the teacher nor the students _____ ready.', opts: ['is', 'are', 'was', 'be'], ans: 'are' },
  { q: '5. "Simultaneously" means:', opts: ['At the same time', 'Beforehand', 'Gradually', 'Reluctantly'], ans: 'At the same time' },
  { q: '6. Not only _____ late, but he also forgot his notes.', opts: ['he arrived', 'did he arrive', 'arrived he', 'was he arrive'], ans: 'did he arrive' },
  { q: '7. A person who is new to an activity is a:', opts: ['Novice', 'Culprit', 'Autocrat', 'Luminary'], ans: 'Novice' },
  { q: '8. The project is not _____ given our current budget.', opts: ['feasible', 'fragile', 'hostile', 'dormant'], ans: 'feasible' },
  { q: '9. By next year, they _____ the bridge.', opts: ['will finish', 'will have finished', 'finished', 'are finishing'], ans: 'will have finished' },
  { q: '10. "Indispensable" is closest in meaning to:', opts: ['Superfluous', 'Essential', 'Temporary', 'Dubious'], ans: 'Essential' }
];

const READING_PASSAGES = {
  air: {
    paragraphs: [
      '<strong>A.</strong> Air pollution is increasingly becoming the focus of government and citizen concern around the globe. Unless pollution reduction measures keep pace with urban growth, air quality in major cities will deteriorate beyond reason.',
      '<strong>B.</strong> Local authorities in London are campaigning to be allowed to enforce anti-pollution laws themselves; at present only the police have the power to do so.',
      '<strong>C.</strong> Britain\'s Royal Automobile Club monitored 60,000 vehicles and found that 12 percent of them produced more than half the total pollution, including quite new cars that were badly tuned.'
    ],
    questions: [
      { id: 1, q: '1. Local authorities in London currently enforce anti-pollution laws.', ans: 'FALSE' },
      { id: 2, q: '2. 12% of monitored vehicles produced over half the total pollution.', ans: 'TRUE' },
      { id: 3, q: '3. All new cars tested had zero emissions.', ans: 'FALSE' }
    ]
  },
  ai: {
    paragraphs: [
      '<strong>A.</strong> Rapid advances in automation have transformed manufacturing and service industries alike. While routine manual tasks are increasingly performed by algorithms and robots, demand for analytical and interpersonal skills continues to grow.',
      '<strong>B.</strong> Economists remain divided on whether automation will permanently eliminate jobs or merely shift workers into emerging sectors. Historical precedents suggest that technological revolutions initially disrupt employment before creating new categories of work.'
    ],
    questions: [
      { id: 1, q: '1. Automation only affects manufacturing industries.', ans: 'FALSE' },
      { id: 2, q: '2. Demand for analytical skills is declining.', ans: 'FALSE' },
      { id: 3, q: '3. All economists agree on the long-term impact of automation.', ans: 'FALSE' }
    ]
  },
  edu: {
    paragraphs: [
      '<strong>A.</strong> Bilingual education programs have gained popularity worldwide as globalization accelerates. Research indicates that children raised with two languages often demonstrate superior executive control and cognitive flexibility.',
      '<strong>B.</strong> However, implementing effective bilingual curricula requires substantial investment in teacher training and culturally responsive materials.'
    ],
    questions: [
      { id: 1, q: '1. Bilingual children often show stronger cognitive flexibility.', ans: 'TRUE' },
      { id: 2, q: '2. Bilingual programs require no additional teacher training.', ans: 'FALSE' },
      { id: 3, q: '3. Bilingual education is mandatory in every country.', ans: 'NOT GIVEN' }
    ]
  }
};

const I18N = {
  vi: {
    brandSubtitle: 'Hệ thống học Tiếng Anh',
    skipIntro: 'Bỏ qua ⏭',
    introLoading: 'Học một chút. Tiến xa mỗi ngày.',
    navOverview: 'Hôm nay',
    navVocab: 'Từ vựng',
    navSpeaking: 'Kỹ năng',
    navRoots: 'Ngữ pháp',
    navPractice: 'Luyện đề',
    navAdmin: 'Quản trị',
    certBtn: 'Chứng nhận',
    installAppBtn: 'Lưu thành Ứng dụng',
    focusBtn: 'Tập trung',
    showMenuBtn: 'Hiện menu',
    heroTitle: 'Nền Tảng Học Tiếng Anh Cao Cấp — Chuẩn Trung Tâm',
    heroDesc: 'Học tới đâu tự động lưu lên máy chủ tới đó. Làm chủ 900+ từ vựng học thuật, luyện Nghe & Nói AI, Ngữ pháp Destination B1–C2, Đọc & Viết IELTS và Thi thử tổng hợp.',
    heroBtnFlashcards: 'Học Flashcards',
    heroBtnSpeaking: 'Luyện Nghe & Nói',
    heroBtnPlacement: 'Kiểm tra đầu vào',
    heroBtnDaily3: '3 Từ Hôm Nay',
    authTitle: 'Tài khoản • HQMT English Hub',
    authLoginTab: 'Đăng nhập',
    authRegTab: 'Đăng ký mới',
    authLoginBtn: 'Đăng nhập & Đồng bộ',
    authRegBtn: 'Tạo tài khoản Học viên',
    phEmail: 'Email học viên',
    phPassword: 'Mật khẩu',
    phFullName: 'Họ và tên học viên',
    phPasswordMin: 'Mật khẩu (tối thiểu 6 ký tự)',
    showPass: 'Hiện',
    hidePass: 'Ẩn',
    guestMode: 'Chế độ Khách',
    guestSyncNote: 'Đăng nhập để lưu tự động',
    syncedNote: 'Đã đồng bộ máy chủ ✓',
    profileBtn: 'Hồ sơ',
    loginBtn: 'Đăng nhập',
    themeDark: 'Tối',
    themeLight: 'Sáng',
    footerSync: 'Dữ liệu học tập được bảo vệ & tự động đồng bộ máy chủ.',
    certTitle: 'CHỨNG NHẬN HỌC TẬP',
    certAwardedTo: 'Chứng nhận học viên',
    certDownloadPdf: 'Tải Chứng nhận PDF',
    skillMasteryTitle: 'Phân tích Năng lực 4 Kỹ năng',
    mistakeBankTitle: 'Ngân hàng Từ hay sai (Ôn tập nhanh)'
  },
  en: {
    brandSubtitle: 'English Learning System',
    skipIntro: 'Skip ⏭',
    introLoading: 'Learn a little. Go far every day.',
    navOverview: 'Today',
    navVocab: 'Vocabulary',
    navSpeaking: 'Skills',
    navRoots: 'Grammar',
    navPractice: 'Practice',
    navAdmin: 'Admin',
    certBtn: 'Certificate',
    installAppBtn: 'Install as App',
    focusBtn: 'Focus Mode',
    showMenuBtn: 'Show Menu',
    heroTitle: 'Premium English Learning Platform — Center Standard',
    heroDesc: 'Your progress syncs automatically to the server in real time. Master 900+ academic words, AI Listening & Speaking, Destination B1–C2 Grammar, IELTS Reading & Writing, and Mock Tests.',
    heroBtnFlashcards: 'Study Flashcards',
    heroBtnSpeaking: 'Listening & Speaking',
    heroBtnPlacement: 'Placement Test',
    heroBtnDaily3: '3 Words Today',
    authTitle: 'Account • HQMT English Hub',
    authLoginTab: 'Sign In',
    authRegTab: 'Sign Up',
    authLoginBtn: 'Sign In & Sync',
    authRegBtn: 'Create Student Account',
    phEmail: 'Student email',
    phPassword: 'Password',
    phFullName: 'Full name',
    phPasswordMin: 'Password (minimum 6 characters)',
    showPass: 'Show',
    hidePass: 'Hide',
    guestMode: 'Guest Mode',
    guestSyncNote: 'Sign in to auto-sync',
    syncedNote: 'Synced with server ✓',
    profileBtn: 'Profile',
    loginBtn: 'Sign In',
    themeDark: 'Dark',
    themeLight: 'Light',
    footerSync: 'Learning progress is protected and automatically synced to the server.',
    certTitle: 'CERTIFICATE OF ACHIEVEMENT',
    certAwardedTo: 'Awarded to',
    certDownloadPdf: 'Download PDF Certificate',
    skillMasteryTitle: '4-Skill Mastery Analytics',
    mistakeBankTitle: 'Mistake Bank (Quick Review)'
  }
};

const TAB_TITLES_I18N = {
  vi: {
    overview: 'Hôm nay',
    vocab: 'Từ vựng & Flashcards',
    speaking: 'Kỹ năng Nghe & Nói AI',
    roots: 'Ngữ pháp, Idioms & Gốc từ',
    practice: 'Luyện đề & Thi',
    focus: 'Góc tập trung • Ôn từ bên hồ',
    arena: 'Anime Đại Chiến & Đấu trường',
    mistakes: 'Sổ lỗi sai • Sai đâu, ôn đó',
    classes: 'Lớp học',
    certlookup: 'Tra cứu Mã Chứng nhận',
    thpt: 'Tiếng Anh THPT (10–11–12)',
    security: 'Bảo mật tài khoản'
  },
  en: {
    overview: 'Today',
    vocab: 'Vocabulary & Flashcards',
    speaking: 'AI Listening & Speaking Lab',
    roots: 'Grammar, Idioms & Roots',
    practice: 'Practice & Mock Tests',
    focus: 'Focus Corner • Lakeside Review',
    arena: 'Anime Battle & Arena',
    mistakes: 'Mistake Notebook',
    classes: 'Classes',
    certlookup: 'Certificate Lookup',
    thpt: 'High School English (10–12)',
    security: 'Account Security'
  }
};

const STORAGE_KEY = 'hqmt_english_hub_v3';
const TOKEN_KEY = 'hqmt_auth_token';
let currentUser = null;
let syncTimer = null;
let pendingSync = false;
let activeTab = 'overview';

let state = {
  mastered: [], bookmarks: [], daysDone: [], bestQuiz: 0, speakingScores: [],
  speechRate: 0.9, voiceURI: '', darkMode: false, lang: 'vi', streak: 1, lastStudyDate: '',
  customWords: [], weakWords: [], wordNotes: {}, examDate: '', dailyGoal: 3,
  todayCount: 0, todayDate: '', srsDue: {}, blitzBest: 0, activityLog: {},
  essays: [], grammarDone: [], readingDone: [], missionsDone: {},
  arenaElo: 1000, classes: [], issuedCerts: [],
  placement: { completed: false, level: 'B1 Foundation', score: 0, recommendedBand: '5.5' },
  vocabMode: 'grid', page: 1, fcIdx: 0, fcFlipped: false
};

function t(key) {
  const lang = state.lang === 'en' ? 'en' : 'vi';
  return (I18N[lang] && I18N[lang][key]) || I18N.vi[key] || key;
}

function applyLanguage() {
  const lang = state.lang === 'en' ? 'en' : 'vi';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (k && I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const k = el.getAttribute('data-i18n-placeholder');
    if (k && I18N[lang][k]) el.setAttribute('placeholder', I18N[lang][k]);
  });
  const hl = document.getElementById('headerLangLabel');
  if (hl) hl.textContent = lang.toUpperCase();
  const sl = document.getElementById('sidebarLangLabel');
  if (sl) sl.textContent = lang === 'en' ? 'EN • English' : 'VI • Tiếng Việt';
  const pt = document.getElementById('pageTitleLabel');
  if (pt) pt.textContent = (TAB_TITLES_I18N[lang] && TAB_TITLES_I18N[lang][activeTab]) || '';
  updateThemeUI();
  updateAuthUI();
}

function toggleLanguage() {
  state.lang = state.lang === 'en' ? 'vi' : 'en';
  applyLanguage();
  saveState();
  showToast(state.lang === 'en' ? 'Switched language to English' : 'Đã chuyển ngôn ngữ sang Tiếng Việt');
}

function updateThemeUI() {
  const isDark = Boolean(state.darkMode);
  document.documentElement.classList.toggle('dark', isDark);
  const label = isDark ? t('themeLight') : t('themeDark');
  const iconName = isDark ? 'sun' : 'moon';
  ['sidebarThemeBtn', 'headerThemeBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    const icon = btn.querySelector('i');
    if (icon) icon.setAttribute('data-lucide', iconName);
  });
  const sLbl = document.getElementById('sidebarThemeLabel');
  if (sLbl) sLbl.textContent = label;
  const hLbl = document.getElementById('headerThemeLabel');
  if (hLbl) hLbl.textContent = label;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function dismissIntroLoader(immediate = false) {
  const loader = document.getElementById('appIntroLoader');
  if (!loader || loader.dataset.dismissed === '1') return;
  loader.dataset.dismissed = '1';
  const bar = document.getElementById('introProgressBar');
  if (bar) bar.style.width = '100%';
  if (immediate) {
    loader.classList.add('opacity-0', 'pointer-events-none');
    setTimeout(() => loader.classList.add('hidden'), 300);
  } else {
    loader.classList.add('opacity-0', 'pointer-events-none');
    setTimeout(() => loader.classList.add('hidden'), 500);
  }
}

function resolveApiUrl(endpoint) {
  const clean = endpoint.startsWith('/') ? endpoint : '/' + endpoint;
  const p = window.location.pathname || '/';
  if (p.includes('/public/')) {
    const base = p.slice(0, p.indexOf('/public/'));
    return base + clean;
  }
  return clean;
}

async function parseJsonSafe(res) {
  const text = await res.text();
  try {
    return { data: JSON.parse(text), isJson: true, raw: text };
  } catch (e) {
    return { data: null, isJson: false, raw: text };
  }
}

// Unified API fetch helper (sends HttpOnly cookie + Bearer token to Node.js backend)
async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY) || '';
  const headers = { ...(options.headers || {}) };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
  return fetch(resolveApiUrl(endpoint), { ...options, headers, credentials: 'include' });
}

// Anti-download & content protection
(function initContentProtection() {
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'u'].includes(e.key.toLowerCase())) {
      e.preventDefault();
      showToast(e.key.toLowerCase() === 's' ? 'HQMT • English Hub không cho tải file về. Hãy dùng "Lưu thành Ứng dụng"!' : 'Nội dung được bảo vệ bản quyền HQMT • English Hub.');
    }
  });
  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.protected-content')) e.preventDefault();
  });
})();

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('ielts_toefl_mastery_v2');
    if (raw) {
      const p = JSON.parse(raw);
      Object.assign(state, p);
    }
    const today = new Date().toISOString().slice(0, 10);
    if (!state.lastStudyDate) { state.lastStudyDate = today; state.streak = 1; }
    else if (state.lastStudyDate !== today) {
      const diff = Math.round((new Date(today) - new Date(state.lastStudyDate)) / 86400000);
      state.streak = diff === 1 ? (state.streak || 1) + 1 : 1;
      state.lastStudyDate = today;
    }
    if (state.todayDate !== today) { state.todayDate = today; state.todayCount = 0; }
    if (state.darkMode) document.documentElement.classList.add('dark');
  } catch (e) {}
}

function setSyncStatus(text, status = 'idle') {
  const el = document.getElementById('syncStatusBadge');
  if (el) el.textContent = text;
  const ht = document.getElementById('headerSyncText');
  const hd = document.getElementById('headerSyncDot');
  if (ht) ht.textContent = text;
  if (hd) {
    hd.className = 'w-1.5 h-1.5 rounded-full ' + (status === 'ok' ? 'bg-emerald-500' : status === 'syncing' ? 'bg-amber-500 animate-pulse' : 'bg-slate-400');
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  if (currentUser) {
    pendingSync = true;
    clearTimeout(syncTimer);
    setSyncStatus('Đang lưu lên máy chủ...', 'syncing');
    syncTimer = setTimeout(() => { syncProgressToServer(true); }, 350);
  }
}

async function syncProgressToServer(silent = false) {
  if (!currentUser) {
    if (!silent) openAuthModal();
    return;
  }
  try {
    const res = await apiFetch('/api/progress/sync', {
      method: 'POST',
      body: JSON.stringify({ progress: state })
    });
    if (res.ok) {
      pendingSync = false;
      const data = await res.json();
      const t = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      setSyncStatus(`Đã lưu máy chủ (${t})`, 'ok');
      if (!silent) showToast('Đã đồng bộ tiến độ lên máy chủ!');
      if (data.progress) {
        Object.assign(state, data.progress);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
      loadLeaderboard();
    } else {
      setSyncStatus('Chờ đồng bộ lại...', 'idle');
    }
  } catch (e) {
    setSyncStatus('Ngoại tuyến (sẽ tự lưu)', 'idle');
  }
}

// Flush pending sync when user closes tab or switches app
window.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && currentUser && pendingSync && navigator.sendBeacon) {
    const token = localStorage.getItem(TOKEN_KEY) || '';
    navigator.sendBeacon('/api/progress/sync', new Blob([JSON.stringify({ progress: state, token })], { type: 'application/json' }));
    pendingSync = false;
  }
});

function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.remove('hidden'); t.classList.add('flex');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { t.classList.add('hidden'); t.classList.remove('flex'); }, 2800);
}

function escapeHtml(s) {
  return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// Auth System
function showAuthError(msg) {
  const box = document.getElementById('authErrorBox');
  if (!box) return;
  if (!msg) { box.classList.add('hidden'); box.textContent = ''; return; }
  box.textContent = msg;
  box.classList.remove('hidden');
}

function togglePassVisibility(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const isPass = inp.type === 'password';
  inp.type = isPass ? 'text' : 'password';
  btn.textContent = isPass ? 'Ẩn' : 'Hiện';
}

function updateAuthUI() {
  const loggedIn = Boolean(currentUser);
  const initials = loggedIn ? currentUser.name.slice(0, 2).toUpperCase() : 'HV';
  document.getElementById('sidebarUserName').textContent = loggedIn ? currentUser.name : t('guestMode');
  document.getElementById('sidebarAvatar').textContent = initials;

  const topAvatar = document.getElementById('topRightAvatar');
  const topLabel = document.getElementById('topRightAuthLabel');
  const topBtn = document.getElementById('topRightAuthBtn');
  const greetName = document.getElementById('homeGreetingName');
  if (greetName) greetName.textContent = loggedIn ? currentUser.name.split(' ').slice(-1)[0] : (state.lang === 'en' ? 'there' : 'bạn');
  if (topAvatar) topAvatar.textContent = initials;
  if (topLabel) topLabel.textContent = loggedIn ? `${t('profileBtn')} (${currentUser.name.split(' ').slice(-1)[0]})` : t('loginBtn');
  if (topBtn) {
    topBtn.className = 'inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full text-white text-xs font-bold shadow-sm transition ' +
      (loggedIn ? 'bg-emerald-700 hover:bg-emerald-600' : 'bg-[#0D7A5F] hover:bg-[#0A624C]');
  }
  setSyncStatus(loggedIn ? t('syncedNote') : t('guestSyncNote'), loggedIn ? 'ok' : 'idle');

  document.getElementById('authLoggedOutView').classList.toggle('hidden', loggedIn);
  document.getElementById('authLoggedInView').classList.toggle('hidden', !loggedIn);
  document.getElementById('adminNavBtn').classList.toggle('hidden', !(loggedIn && currentUser.role === 'admin'));

  // Sync full-page Account tab & Practice auth note
  const accOut = document.getElementById('accLoggedOutView');
  const accIn = document.getElementById('accLoggedInView');
  if (accOut) accOut.classList.toggle('hidden', loggedIn);
  if (accIn) accIn.classList.toggle('hidden', !loggedIn);

  const pNote = document.getElementById('practiceAuthNote');
  if (pNote) {
    pNote.innerHTML = loggedIn
      ? `✅ Đã đăng nhập (<strong>${escapeHtml(currentUser.name)}</strong>) — Kết quả làm bài sẽ tự động lưu vào tài khoản của bạn.`
      : `Bạn có thể làm thử ngay. <button type="button" onclick="openAuthModal()" class="font-bold text-[#0D7A5F] hover:underline">Đăng nhập trước khi bắt đầu</button> để lưu kết quả vào tài khoản; hoặc lưu ngay sau khi làm xong.`;
  }

  if (loggedIn) {
    const targetText = 'Mục tiêu Tiếng Anh: ' + (currentUser.targetBand || 'B1 – THPT');
    document.getElementById('profileNameLabel').textContent = currentUser.name + (currentUser.role === 'admin' ? ' (Admin)' : '');
    document.getElementById('profileEmailLabel').textContent = currentUser.email;
    document.getElementById('profileBandLabel').textContent = targetText;
    document.getElementById('profEditName').value = currentUser.name || '';
    const bandSel = document.getElementById('profEditBand');
    if (bandSel) {
      const targetVal = currentUser.targetBand || 'B1 – THPT';
      const hasOpt = Array.from(bandSel.options).some(o => o.value === targetVal);
      bandSel.value = hasOpt ? targetVal : 'B1 – THPT';
    }
    if (document.getElementById('accAvatarBig')) document.getElementById('accAvatarBig').textContent = initials;
    if (document.getElementById('accNameLabel')) document.getElementById('accNameLabel').textContent = currentUser.name + (currentUser.role === 'admin' ? ' (Admin)' : '');
    if (document.getElementById('accEmailLabel')) document.getElementById('accEmailLabel').textContent = currentUser.email;
    if (document.getElementById('accBandLabel')) document.getElementById('accBandLabel').textContent = targetText;
    if (document.getElementById('accEditName')) document.getElementById('accEditName').value = currentUser.name || '';
    const accBandSel = document.getElementById('accEditBand');
    if (accBandSel) {
      const targetVal = currentUser.targetBand || 'B1 – THPT';
      const hasOpt = Array.from(accBandSel.options).some(o => o.value === targetVal);
      accBandSel.value = hasOpt ? targetVal : 'B1 – THPT';
    }
  }
  renderEssayHistory();
}

function handleTopRightAuthClick() {
  if (currentUser) switchTab('account');
  else openAuthModal();
}

async function applyPendingPracticeResultIfAny() {
  if (!currentUser) return;
  const raw = localStorage.getItem('hqmt_pending_result');
  if (!raw) return;
  try {
    const p = JSON.parse(raw);
    localStorage.removeItem('hqmt_pending_result');
    state.bestQuiz = Math.max(state.bestQuiz || 0, p.score || 0);
    state.quizHistory = state.quizHistory || [];
    state.quizHistory.unshift({ title: p.title || 'Luyện đề', score: p.score, total: p.total, ts: p.ts || Date.now() });
    if (typeof awardXp === 'function') awardXp((p.score || 0) * 5);
    saveState();
    await syncProgressToServer(true);
    updateKPIs();
    showToast(`🎉 Đã tự động lưu kết quả "${p.title}" (${p.score}/${p.total}) vào tài khoản!`);
  } catch (e) {
    localStorage.removeItem('hqmt_pending_result');
  }
}

function savePendingPracticeAndAuth(score, total, title) {
  localStorage.setItem('hqmt_pending_result', JSON.stringify({ score, total, title, ts: Date.now() }));
  showToast('Vui lòng đăng nhập hoặc đăng ký để tự động lưu kết quả này!');
  openAuthModal();
}

async function handleAccountProfileUpdate(e) {
  e.preventDefault();
  try {
    const res = await apiFetch('/api/profile', {
      method: 'PUT',
      body: JSON.stringify({
        name: document.getElementById('accEditName').value,
        targetBand: document.getElementById('accEditBand').value
      })
    });
    const data = await res.json();
    if (!res.ok) return showToast(data.error || 'Không thể cập nhật hồ sơ');
    currentUser = data.user;
    updateAuthUI(); loadLeaderboard();
    showToast('Đã cập nhật hồ sơ thành công!');
  } catch (err) { showToast('Lỗi kết nối máy chủ.'); }
}

async function handleAccountPasswordChange(e) {
  e.preventDefault();
  try {
    const res = await apiFetch('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({
        oldPassword: document.getElementById('accOldPass').value,
        newPassword: document.getElementById('accNewPass').value
      })
    });
    const data = await res.json();
    if (!res.ok) return showToast(data.error || 'Không thể đổi mật khẩu');
    document.getElementById('accOldPass').value = '';
    document.getElementById('accNewPass').value = '';
    showToast('Đổi mật khẩu thành công!');
  } catch (err) { showToast('Lỗi kết nối máy chủ.'); }
}

function openAuthModal() { showAuthError(''); document.getElementById('authModal').classList.remove('hidden'); document.getElementById('authModal').classList.add('flex'); updateAuthUI(); }
function closeAuthModal() { document.getElementById('authModal').classList.add('hidden'); document.getElementById('authModal').classList.remove('flex'); }
function switchAuthTab(tab) {
  showAuthError('');
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
  document.getElementById('authTabLoginBtn').className = 'py-2 rounded-lg ' + (tab === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600');
  document.getElementById('authTabRegBtn').className = 'py-2 rounded-lg ' + (tab === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600');
}

async function handleLogin(e) {
  e.preventDefault();
  showAuthError('');
  const email = (document.getElementById('loginEmail').value || '').trim();
  const password = document.getElementById('loginPassword').value || '';
  if (!email || !email.includes('@')) return showAuthError(state.lang === 'en' ? 'Please enter a valid email address.' : 'Vui lòng nhập email hợp lệ.');
  if (!password) return showAuthError(state.lang === 'en' ? 'Please enter your password.' : 'Vui lòng nhập mật khẩu.');

  const totpCode = (document.getElementById('login2faCode')?.value || '').trim();
  const btn = document.getElementById('loginSubmitBtn');
  btn.disabled = true; btn.textContent = state.lang === 'en' ? 'Signing in...' : 'Đang đăng nhập...';
  try {
    const res = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, totpCode })
    });
    const parsed = await parseJsonSafe(res);
    if (!parsed.isJson) {
      const ct = res.headers.get('content-type') || 'unknown';
      showAuthError(state.lang === 'en'
        ? `Node.js server (server.js) did not return JSON (HTTP ${res.status}, ${ct}). In Plesk > Node.js, verify Application Startup File = server.js, Enable Node.js, and click Restart App.`
        : `Máy chủ Node.js (server.js) chưa phản hồi JSON (HTTP ${res.status}, ${ct}). Trên Plesk > Node.js, hãy đặt Startup File = server.js, bật Node.js và nhấn Restart App.`);
      return;
    }
    const data = parsed.data;
    if (data.requires2fa) {
      const grp = document.getElementById('login2faGroup');
      if (grp) grp.classList.remove('hidden');
      document.getElementById('login2faCode')?.focus();
      showAuthError(data.message || 'Vui lòng nhập mã 6 số từ Google / Microsoft Authenticator.');
      return;
    }
    if (!res.ok) { showAuthError(data.error || (state.lang === 'en' ? 'Incorrect email or password.' : 'Email hoặc mật khẩu không đúng.')); return; }
    if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
    currentUser = data.user;
    const grp = document.getElementById('login2faGroup');
    if (grp) grp.classList.add('hidden');
    if (document.getElementById('login2faCode')) document.getElementById('login2faCode').value = '';
    if (data.progress) Object.assign(state, data.progress);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    await fetchVocabFromServer();
    await applyPendingPracticeResultIfAny();
    updateAuthUI(); updateKPIs(); renderVocab(); renderThirtyDays(); loadLeaderboard(); loadSecurityOverview();
    if (Array.isArray(data.securityAlerts) && data.securityAlerts.length) renderWebSecurityAlerts(data.securityAlerts);
    closeAuthModal();
    showToast((state.lang === 'en' ? 'Welcome back, ' : 'Chào mừng ') + currentUser.name + '!');
  } catch (err) {
    showAuthError(state.lang === 'en' ? 'Unable to reach the server. Please check your connection.' : 'Không thể kết nối máy chủ. Vui lòng kiểm tra lại mạng hoặc khởi động server.');
  } finally {
    btn.disabled = false; btn.textContent = t('authLoginBtn');
  }
}

async function handleRegister(e) {
  e.preventDefault();
  showAuthError('');
  const name = (document.getElementById('regName').value || '').trim();
  const email = (document.getElementById('regEmail').value || '').trim();
  const password = document.getElementById('regPassword').value || '';
  const targetBand = document.getElementById('regTargetBand').value || '7.0';
  if (!name) return showAuthError(state.lang === 'en' ? 'Please enter your full name.' : 'Vui lòng nhập họ tên học viên.');
  if (!email || !email.includes('@')) return showAuthError(state.lang === 'en' ? 'Please enter a valid email address.' : 'Email không hợp lệ.');
  if (password.length < 6) return showAuthError(state.lang === 'en' ? 'Password must be at least 6 characters.' : 'Mật khẩu tối thiểu 6 ký tự.');

  const btn = document.getElementById('regSubmitBtn');
  btn.disabled = true; btn.textContent = state.lang === 'en' ? 'Creating account...' : 'Đang tạo tài khoản...';
  try {
    const res = await apiFetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, targetBand })
    });
    const parsed = await parseJsonSafe(res);
    if (!parsed.isJson) {
      const ct = res.headers.get('content-type') || 'unknown';
      showAuthError(state.lang === 'en'
        ? `Node.js server (server.js) did not return JSON (HTTP ${res.status}, ${ct}). In Plesk > Node.js, verify Application Startup File = server.js, Enable Node.js, and click Restart App.`
        : `Máy chủ Node.js (server.js) chưa phản hồi JSON (HTTP ${res.status}, ${ct}). Trên Plesk > Node.js, hãy đặt Startup File = server.js, bật Node.js và nhấn Restart App.`);
      return;
    }
    const data = parsed.data;
    if (!res.ok) { showAuthError(data.error || (state.lang === 'en' ? 'Registration failed.' : 'Đăng ký thất bại.')); return; }
    if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
    currentUser = data.user;
    await applyPendingPracticeResultIfAny();
    await syncProgressToServer(true);
    updateAuthUI(); updateKPIs(); loadLeaderboard();
    closeAuthModal();
    showToast(state.lang === 'en' ? 'Student account created successfully!' : 'Tạo tài khoản thành công!');
  } catch (err) {
    showAuthError(state.lang === 'en' ? 'Unable to reach the server.' : 'Không thể kết nối máy chủ.');
  } finally {
    btn.disabled = false; btn.textContent = t('authRegBtn');
  }
}

async function handleUpdateProfile(e) {
  e.preventDefault();
  showAuthError('');
  try {
    const res = await apiFetch('/api/profile', {
      method: 'PUT',
      body: JSON.stringify({
        name: document.getElementById('profEditName').value,
        targetBand: document.getElementById('profEditBand').value
      })
    });
    const data = await res.json();
    if (!res.ok) return showAuthError(data.error || 'Không thể cập nhật');
    currentUser = data.user;
    updateAuthUI(); loadLeaderboard();
    showToast('Đã cập nhật hồ sơ!');
  } catch (e) { showAuthError('Lỗi kết nối máy chủ.'); }
}

async function handleChangePassword(e) {
  e.preventDefault();
  showAuthError('');
  try {
    const res = await apiFetch('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({
        oldPassword: document.getElementById('oldPassInput').value,
        newPassword: document.getElementById('newPassInput').value
      })
    });
    const data = await res.json();
    if (!res.ok) return showAuthError(data.error || 'Không thể đổi mật khẩu');
    e.target.reset();
    showToast('Đổi mật khẩu thành công!');
  } catch (e) { showAuthError('Lỗi kết nối máy chủ.'); }
}

async function handleLogout() {
  try { await apiFetch('/api/auth/logout', { method: 'POST' }); } catch (e) {}
  localStorage.removeItem(TOKEN_KEY);
  currentUser = null;
  updateAuthUI();
  closeAuthModal();
  showToast('Đã đăng xuất.');
}

async function checkSessionOnBoot() {
  try {
    const res = await apiFetch('/api/auth/me');
    if (res.ok) {
      const data = await res.json();
      currentUser = data.user;
      if (data.progress) Object.assign(state, data.progress);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch (e) {}
  updateAuthUI();
}

async function fetchVocabFromServer() {
  try {
    const res = await apiFetch('/api/vocab');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.vocab)) {
        BASE_VOCAB_DATA = data.vocab;
        VOCAB_DATA = [...(state.customWords || []), ...BASE_VOCAB_DATA];
        populateWeekFilter();
      }
    }
  } catch (e) {}
}

async function loadLeaderboard() {
  try {
    const res = await apiFetch('/api/leaderboard');
    if (!res.ok) return;
    const data = await res.json();
    const box = document.getElementById('leaderboardList');
    const list = data.leaderboard || [];
    box.innerHTML = list.length ? list.map((u, idx) => `
      <div class="flex items-center justify-between p-2 rounded-xl ${idx === 0 ? 'bg-amber-50 border border-amber-200' : 'bg-slate-50'}">
        <div class="flex items-center gap-2 min-w-0">
          <span class="font-extrabold text-indigo-600 w-4">#${idx + 1}</span>
          <span class="font-semibold text-slate-800 truncate">${escapeHtml(u.name)}</span>
        </div>
        <span class="font-mono font-bold text-emerald-700 shrink-0">${u.xp} XP</span>
      </div>`).join('') : '<p class="text-slate-400">Chưa có học viên nào.</p>';
  } catch (e) {}
}

async function loadAnnouncements() {
  try {
    const res = await apiFetch('/api/announcements');
    if (!res.ok) return;
    const data = await res.json();
    const list = data.announcements || [];
    if (list.length) {
      document.getElementById('annTitle').textContent = list[0].title;
      document.getElementById('annContent').textContent = list[0].content;
      document.getElementById('announcementBanner').classList.remove('hidden');
    }
  } catch (e) {}
}

// Audio Engine
let availableVoices = [];
let currentAudioObj = null;
function populateVoices() {
  if (!('speechSynthesis' in window)) return;
  availableVoices = window.speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  const sel = document.getElementById('voiceSelect');
  if (!sel) return;
  sel.innerHTML = availableVoices.length
    ? availableVoices.map(v => `<option value="${escapeHtml(v.voiceURI)}">${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`).join('')
    : '<option value="">Giọng mặc định (en-US)</option>';
  if (state.voiceURI && availableVoices.some(v => v.voiceURI === state.voiceURI)) sel.value = state.voiceURI;
}
if ('speechSynthesis' in window) { populateVoices(); window.speechSynthesis.onvoiceschanged = populateVoices; }

function stopAllAudio() {
  try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  try { if (currentAudioObj) { currentAudioObj.pause(); currentAudioObj = null; } } catch (e) {}
}

async function playFallbackAudio(text, onEnd) {
  const clean = String(text || '').trim();
  if (!clean) return;
  const tryPlay = (url) => new Promise((res, rej) => {
    try {
      const a = new Audio(url);
      a.playbackRate = state.speechRate || 0.9;
      currentAudioObj = a;
      a.onended = () => { if (typeof onEnd === 'function') onEnd(); res(true); };
      a.onerror = () => rej(new Error('err'));
      const p = a.play(); if (p && p.catch) p.catch(rej);
    } catch (e) { rej(e); }
  });
  if (/^[A-Za-z\-']+$/.test(clean)) {
    try {
      const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(clean.toLowerCase()));
      if (r.ok) {
        const d = await r.json();
        const f = ((d && d[0] && d[0].phonetics) || []).find(x => x && x.audio && x.audio.length > 5);
        if (f) { await tryPlay(f.audio.startsWith('//') ? 'https:' + f.audio : f.audio); return; }
      }
    } catch (e) {}
  }
  try { await tryPlay('https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=' + encodeURIComponent(clean.slice(0, 180))); return; } catch (e) {}
  if (typeof onEnd === 'function') onEnd();
}

let ttsDebounceTimer = null;
let ttsSessionId = 0;

function speakText(text, onEnd) {
  const clean = String(text || '').trim();
  if (!clean) return;
  ttsSessionId++;
  const myId = ttsSessionId;
  clearTimeout(ttsDebounceTimer);
  stopAllAudio();
  ttsDebounceTimer = setTimeout(() => {
    if (myId !== ttsSessionId) return;
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      playFallbackAudio(clean, onEnd);
      return;
    }
    try {
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'en-US';
      u.rate = state.speechRate || 0.9;
      const m = availableVoices.find(v => v.voiceURI === state.voiceURI);
      if (m) u.voice = m;
      let done = false;
      u.onend = () => { if (!done && myId === ttsSessionId) { done = true; if (typeof onEnd === 'function') onEnd(); } };
      u.onerror = () => { if (!done && myId === ttsSessionId) { done = true; playFallbackAudio(clean, onEnd); } };
      window.speechSynthesis.speak(u);
    } catch (e) {
      if (myId === ttsSessionId) playFallbackAudio(clean, onEnd);
    }
  }, 110);
}

function setSpeechRate(rate) { state.speechRate = rate; saveState(); updateRateButtons(); }
function updateAudioPref() { state.voiceURI = document.getElementById('voiceSelect').value; saveState(); }
function updateRateButtons() {
  document.getElementById('speedLabel').textContent = state.speechRate + 'x';
  document.getElementById('headerSpeedBadge').textContent = state.speechRate + 'x';
  document.querySelectorAll('.rate-btn').forEach(b => {
    const on = parseFloat(b.dataset.rate) === state.speechRate;
    b.className = 'rate-btn py-2 rounded-xl border text-xs font-semibold ' + (on ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600');
  });
}
function openAudioSettingsModal() { populateVoices(); updateRateButtons(); document.getElementById('audioModal').classList.remove('hidden'); document.getElementById('audioModal').classList.add('flex'); }
function closeAudioSettingsModal() { document.getElementById('audioModal').classList.add('hidden'); document.getElementById('audioModal').classList.remove('flex'); }

// Navigation
function switchTab(tabId) {
  activeTab = tabId;
  const lang = state.lang === 'en' ? 'en' : 'vi';
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById('tab-' + tabId).classList.remove('hidden');
  document.getElementById('pageTitleLabel').textContent = (TAB_TITLES_I18N[lang] && TAB_TITLES_I18N[lang][tabId]) || '';
  document.querySelectorAll('.tab-btn').forEach(b => {
    const active = b.dataset.tab === tabId;
    if (b.closest('aside')) {
      b.className = 'tab-btn w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition ' + (active ? 'os-nav-active' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900');
    } else {
      b.className = 'tab-btn flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ' + (active ? 'text-[#0D7A5F]' : 'text-slate-500');
    }
  });
  lucide.createIcons();
}
document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

let zenActive = false;
function toggleZenMode() {
  zenActive = !zenActive;
  const sb = document.getElementById('appSidebar');
  if (zenActive) { sb.classList.remove('lg:flex'); sb.classList.add('hidden'); }
  else { sb.classList.add('lg:flex'); }
  document.getElementById('zenModeBtn').innerHTML = zenActive
    ? '<i data-lucide="minimize-2" class="w-3.5 h-3.5"></i><span>Hiện menu</span>'
    : '<i data-lucide="maximize-2" class="w-3.5 h-3.5"></i><span>Tập trung</span>';
  lucide.createIcons();
}

function switchPracticeSub(subId) {
  document.querySelectorAll('.psub-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById('psub-' + subId).classList.remove('hidden');
  document.querySelectorAll('.psub-btn').forEach(b => {
    const active = b.dataset.psub === subId;
    b.className = 'psub-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition ' + (active ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50');
  });
}

// KPIs & Missions
function logStudyActivity(pts) {
  const today = new Date().toISOString().slice(0, 10);
  state.activityLog[today] = (state.activityLog[today] || 0) + (pts || 1);
  saveState();
  renderActivity7Days();
  renderDailyMissions();
}

function renderDailyMissions() {
  const box = document.getElementById('dailyMissionsBox');
  if (!box) return;
  const missions = [
    { label: `Học ${state.dailyGoal || 3} từ mới hôm nay`, done: (state.todayCount || 0) >= (state.dailyGoal || 3), action: "switchTab('vocab')" },
    { label: 'Luyện phát âm AI (Speaking)', done: (state.speakingScores || []).length > 0, action: "switchTab('speaking')" },
    { label: 'Hoàn thành 1 bài Quiz / Ngữ pháp', done: (state.bestQuiz || 0) > 0, action: "switchTab('practice')" }
  ];
  box.innerHTML = missions.map(m => `
    <div onclick="${m.action}" class="p-2.5 rounded-xl border cursor-pointer flex items-center justify-between gap-2 ${m.done ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-300'}">
      <span class="font-semibold ${m.done ? 'line-through' : ''}">${escapeHtml(m.label)}</span>
      <span class="text-[11px] font-bold">${m.done ? '✓ Xong' : 'Làm →'}</span>
    </div>`).join('');
}

function updateKPIs() {
  const totalV = Math.max(1, VOCAB_DATA.length);
  const mCount = state.mastered.length;
  document.getElementById('kpiMastered').textContent = mCount;
  document.getElementById('kpiTotalVocab').textContent = totalV;
  document.getElementById('sidebarTotalVocab').textContent = totalV;
  document.getElementById('kpiMasteredBar').style.width = Math.min(100, Math.round((mCount / totalV) * 100)) + '%';
  document.getElementById('kpiBookmarks').textContent = state.bookmarks.length;
  document.getElementById('kpiDays').textContent = state.daysDone.length;
  document.getElementById('kpiDaysBar').style.width = Math.round((state.daysDone.length / 30) * 100) + '%';
  document.getElementById('kpiBestQuiz').textContent = state.bestQuiz + '%';
  document.getElementById('daysProgressBadge').textContent = state.daysDone.length + '/30';
  document.getElementById('kpiSpeakingCount').textContent = state.speakingScores.length;
  document.getElementById('kpiSpeakingAvg').textContent = state.speakingScores.length
    ? Math.round(state.speakingScores.reduce((a, b) => a + b, 0) / state.speakingScores.length) + '%'
    : '--%';
  document.getElementById('weakWordsCount').textContent = state.weakWords.length;
  document.getElementById('sidebarMastered').textContent = mCount;
  document.getElementById('sidebarStreak').textContent = state.streak;

  const plc = state.placement || { level: 'B1 Foundation' };
  document.getElementById('placementLevelBadge').textContent = 'Trình độ: ' + plc.level;

  const essaysCount = (state.essays || []).length;
  const xp = (mCount * 10) + (state.daysDone.length * 25) + (state.speakingScores.length * 5) + (essaysCount * 20) + Math.round(state.bestQuiz / 2);
  let rank = 'Band 5.5 Explorer'; let pct = Math.min(100, Math.round((xp / 250) * 100));
  if (xp >= 1500) { rank = 'Band 8.5+ Master'; pct = 100; }
  else if (xp >= 700) { rank = 'Band 7.5 Achiever'; pct = Math.round(((xp - 700) / 800) * 100); }
  else if (xp >= 250) { rank = 'Band 6.5 Builder'; pct = Math.round(((xp - 250) / 450) * 100); }
  document.getElementById('userRankBadge').textContent = rank + ' • ' + xp + ' XP';
  document.getElementById('sidebarRank').textContent = rank;
  document.getElementById('sidebarXP').textContent = xp + ' XP';
  document.getElementById('sidebarXPBar').style.width = Math.max(6, pct) + '%';

  const bb = document.getElementById('blitzBestScore');
  if (bb) bb.textContent = state.blitzBest || 0;

  renderDailyMissions();
  renderWeeklyHeatmap();
  renderPOSBreakdown();
  renderBadges();
  renderActivity7Days();
  renderExamGoalUI();
  calcIeltsBand();
}

function renderWeeklyHeatmap() {
  const box = document.getElementById('weeklyHeatmap');
  const weeks = [...new Set(BASE_VOCAB_DATA.map(v => v.w))].filter(w => w > 0).sort((a, b) => a - b);
  box.innerHTML = weeks.map(w => {
    const total = BASE_VOCAB_DATA.filter(v => v.w === w).length;
    const done = BASE_VOCAB_DATA.filter(v => v.w === w && state.mastered.includes(v.w + ':' + v.word)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    let bg = 'bg-slate-100 text-slate-600 border-slate-200';
    if (pct === 100) bg = 'bg-emerald-500 text-white border-emerald-600';
    else if (pct >= 50) bg = 'bg-emerald-200 text-emerald-900 border-emerald-300';
    else if (pct > 0) bg = 'bg-indigo-100 text-indigo-800 border-indigo-200';
    return `<button onclick="jumpToWeek(${w})" class="p-1 rounded-lg border text-[10px] font-bold text-center hover:scale-105 transition ${bg}" title="Week ${w}: ${done}/${total}">W${w}</button>`;
  }).join('');
}
function jumpToWeek(w) { switchTab('vocab'); setVocabMode('grid'); document.getElementById('weekFilter').value = String(w); document.getElementById('vocabSearch').value = ''; state.page = 1; renderVocab(); }
function openWeakWordsReview() { switchTab('vocab'); document.getElementById('statusFilter').value = 'weak'; document.getElementById('weekFilter').value = 'all'; setVocabMode('flashcard'); state.fcIdx = 0; renderVocab(); }

function renderPOSBreakdown() {
  const box = document.getElementById('posBreakdownGrid');
  const cats = [{ key: 'n', label: 'Danh từ', color: 'bg-sky-500' }, { key: 'v', label: 'Động từ', color: 'bg-emerald-500' }, { key: 'adj', label: 'Tính từ', color: 'bg-violet-500' }, { key: 'adv', label: 'Trạng từ', color: 'bg-amber-500' }];
  box.innerHTML = cats.map(c => {
    const total = BASE_VOCAB_DATA.filter(v => (v.pos || '').toLowerCase().includes(c.key)).length;
    const done = BASE_VOCAB_DATA.filter(v => (v.pos || '').toLowerCase().includes(c.key) && state.mastered.includes(v.w + ':' + v.word)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return `<div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5"><div class="flex justify-between text-[11px] font-bold"><span>${c.label}</span><span>${done}/${total}</span></div><div class="h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full ${c.color}" style="width:${pct}%"></div></div></div>`;
  }).join('');
}

function calcIeltsBand() {
  const avg = ((+document.getElementById('bandL').value || 0) + (+document.getElementById('bandR').value || 0) + (+document.getElementById('bandW').value || 0) + (+document.getElementById('bandS').value || 0)) / 4;
  const ov = Math.round(avg * 2) / 2;
  let cefr = ov >= 8.5 ? 'C2' : ov >= 7.0 ? 'C1' : ov >= 5.5 ? 'B2' : 'B1';
  document.getElementById('bandOverallResult').textContent = ov.toFixed(1) + ' (CEFR ' + cefr + ')';
}

function renderBadges() {
  const badges = [
    { name: 'Khởi đầu', desc: '10 từ', ok: state.mastered.length >= 10 },
    { name: 'Bách khoa', desc: '100 từ', ok: state.mastered.length >= 100 },
    { name: 'Bền bỉ', desc: '3 ngày', ok: state.streak >= 3 },
    { name: 'Nói chuẩn', desc: '5 lượt', ok: state.speakingScores.length >= 5 },
    { name: 'Phủ Xanh', desc: '15 ngày', ok: state.daysDone.length >= 15 },
    { name: 'Blitz Pro', desc: '100+ đ', ok: (state.blitzBest || 0) >= 100 }
  ];
  document.getElementById('badgesGrid').innerHTML = badges.map(b => `<div class="p-2 rounded-xl border text-center ${b.ok ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'}"><div class="text-[11px] font-extrabold">${b.name}</div><div class="text-[10px]">${b.desc}</div></div>`).join('');
}

function renderActivity7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    days.push({ lbl: d.getDate() + '/' + (d.getMonth() + 1), val: (state.activityLog && state.activityLog[d.toISOString().slice(0, 10)]) || 0 });
  }
  const max = Math.max(5, ...days.map(x => x.val));
  document.getElementById('activity7Days').innerHTML = days.map(d => `<div class="flex flex-col items-center gap-1 h-full justify-end"><span class="text-[10px] font-bold text-slate-500">${d.val}</span><div class="w-full max-w-[26px] rounded-t-md ${d.val ? 'bg-sky-500' : 'bg-slate-200'}" style="height:${Math.max(10, Math.round((d.val / max) * 100))}%"></div><span class="text-[10px] text-slate-400">${d.lbl}</span></div>`).join('');
}

function saveExamGoal() {
  state.examDate = document.getElementById('examDateInput').value;
  state.dailyGoal = parseInt(document.getElementById('dailyGoalSelect').value, 10) || 3;
  saveState(); renderExamGoalUI(); renderDailyMissions(); showToast('Đã lưu mục tiêu!');
}
function renderExamGoalUI() {
  document.getElementById('examDateInput').value = state.examDate || '';
  document.getElementById('dailyGoalSelect').value = String(state.dailyGoal || 3);
  document.getElementById('todayMasteredCount').textContent = state.todayCount || 0;
  document.getElementById('todayGoalTarget').textContent = state.dailyGoal || 3;
  const diff = state.examDate ? Math.ceil((new Date(state.examDate) - new Date()) / 86400000) : null;
  document.getElementById('examDaysLeft').textContent = diff === null ? '-- ngày' : (diff >= 0 ? diff + ' ngày' : 'Đã qua');
}

// Vocab & Flashcards
function populateWeekFilter() {
  const wf = document.getElementById('weekFilter');
  wf.innerHTML = '<option value="all">Tất cả tuần (1–63)</option>';
  [...new Set(VOCAB_DATA.map(v => v.w))].sort((a,b) => a-b).forEach(w => {
    const o = document.createElement('option');
    o.value = String(w); o.textContent = w === 0 ? 'Từ cá nhân / Trung tâm' : 'Week ' + w;
    wf.appendChild(o);
  });
}

function getFilteredVocab() {
  const q = document.getElementById('vocabSearch').value.trim().toLowerCase();
  const w = document.getElementById('weekFilter').value;
  const pos = document.getElementById('posFilter').value;
  const st = document.getElementById('statusFilter').value;
  const res = VOCAB_DATA.filter(item => {
    if (w !== 'all' && String(item.w) !== w) return false;
    if (pos !== 'all' && !(item.pos || '').toLowerCase().includes(pos)) return false;
    const id = item.w + ':' + item.word;
    if (st === 'mastered' && !state.mastered.includes(id)) return false;
    if (st === 'unmastered' && state.mastered.includes(id)) return false;
    if (st === 'bookmarked' && !state.bookmarks.includes(id)) return false;
    if (st === 'weak' && !state.weakWords.includes(id)) return false;
    if (st === 'due' && (!state.srsDue[id] || state.srsDue[id] > Date.now())) return false;
    if (q && !(item.word + ' ' + item.en + ' ' + item.vi).toLowerCase().includes(q)) return false;
    return true;
  });
  const sortBy = document.getElementById('sortFilter').value;
  if (sortBy === 'az') res.sort((a, b) => a.word.localeCompare(b.word));
  else if (sortBy === 'za') res.sort((a, b) => b.word.localeCompare(a.word));
  else res.sort((a, b) => a.w - b.w);
  return res;
}

function toggleMastered(id) {
  const idx = state.mastered.indexOf(id);
  if (idx >= 0) state.mastered.splice(idx, 1);
  else { state.mastered.push(id); state.todayCount++; logStudyActivity(1); }
  saveState(); updateKPIs(); renderVocab();
}
function toggleBookmark(id) {
  const idx = state.bookmarks.indexOf(id);
  if (idx >= 0) { state.bookmarks.splice(idx, 1); showToast('Đã bỏ đánh dấu'); }
  else { state.bookmarks.push(id); showToast('Đã lưu đánh dấu'); }
  saveState(); updateKPIs(); renderVocab();
}
function setVocabMode(mode) {
  state.vocabMode = mode;
  document.getElementById('vocabGridView').classList.toggle('hidden', mode !== 'grid');
  document.getElementById('vocabFlashcardView').classList.toggle('hidden', mode === 'grid');
  document.getElementById('modeGridBtn').className = 'px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ' + (mode === 'grid' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600');
  document.getElementById('modeFlashBtn').className = 'px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ' + (mode === 'flashcard' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600');
  renderVocab();
}

const PER_PAGE = 24;
function renderVocab() {
  const list = getFilteredVocab();
  document.getElementById('vocabMatchCount').textContent = list.length;
  if (state.vocabMode === 'grid') {
    const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (state.page > totalPages) state.page = totalPages;
    const slice = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    const grid = document.getElementById('vocabGrid');
    grid.innerHTML = slice.length ? slice.map(item => {
      const id = item.w + ':' + item.word;
      const isM = state.mastered.includes(id);
      const isB = state.bookmarks.includes(id);
      const sw = escapeHtml(item.word).replace(/'/g, "\\'");
      const se = escapeHtml(item.ex_en).replace(/'/g, "\\'");
      const sid = escapeHtml(id).replace(/'/g, "\\'");
      return `
        <article class="bg-white rounded-2xl border ${isM ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'} p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-3 hover:shadow-md transition">
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="flex items-center gap-2 flex-wrap"><h4 class="text-base sm:text-lg font-extrabold text-slate-900">${escapeHtml(item.word)}</h4>${item.pos ? `<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-mono">${escapeHtml(item.pos)}</span>` : ''}</div>
                ${item.ipa ? `<p class="text-xs font-mono text-indigo-600">${escapeHtml(item.ipa)}</p>` : ''}
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button onclick="speakText('${sw}')" class="p-1.5 rounded-lg hover:bg-indigo-50 text-indigo-600"><i data-lucide="volume-2" class="w-4 h-4"></i></button>
                <button onclick="sendToSpeakingStudio('${sid}')" class="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500"><i data-lucide="mic" class="w-4 h-4"></i></button>
                <button onclick="toggleBookmark('${sid}')" class="p-1.5 rounded-lg hover:bg-amber-50 ${isB ? 'text-amber-500' : 'text-slate-400'}"><i data-lucide="bookmark" class="w-4 h-4"></i></button>
              </div>
            </div>
            <div class="text-xs sm:text-sm">${item.en ? `<p class="font-medium text-slate-800">${escapeHtml(item.en)}</p>` : ''}${item.vi ? `<p class="text-indigo-700 font-medium mt-0.5">${escapeHtml(item.vi)}</p>` : ''}</div>
            ${item.ex_en ? `<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 space-y-1"><div class="flex justify-between gap-2"><p class="italic">"${escapeHtml(item.ex_en)}"</p><button onclick="speakText('${se}')" class="text-indigo-600 shrink-0"><i data-lucide="play-circle" class="w-3.5 h-3.5"></i></button></div>${item.ex_vi ? `<p class="text-slate-500">${escapeHtml(item.ex_vi)}</p>` : ''}</div>` : ''}
            ${state.wordNotes[id] ? `<div class="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-800"><strong>Ghi chú:</strong> ${escapeHtml(state.wordNotes[id])}</div>` : ''}
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-slate-100">
            <div class="flex items-center gap-2"><span class="text-[11px] font-semibold text-slate-400">${item.w ? 'W' + item.w : 'Bổ sung'}</span><button onclick="openNoteModal('${sid}', '${sw}')" class="text-[11px] font-semibold text-indigo-600 hover:underline">Ghi chú</button></div>
            <button onclick="toggleMastered('${sid}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold ${isM ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}">${isM ? 'Đã thuộc' : 'Thuộc từ này'}</button>
          </div>
        </article>`;
    }).join('') : '<div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">Không tìm thấy từ phù hợp.</div>';
    document.getElementById('vocabPagination').innerHTML = totalPages > 1 ? `<button onclick="goPage(${state.page-1})" ${state.page<=1?'disabled':''} class="px-3 py-1.5 rounded-lg border bg-white text-xs font-semibold disabled:opacity-40">Trước</button><span class="text-xs px-2">${state.page}/${totalPages}</span><button onclick="goPage(${state.page+1})" ${state.page>=totalPages?'disabled':''} class="px-3 py-1.5 rounded-lg border bg-white text-xs font-semibold disabled:opacity-40">Sau</button>` : '';
  } else {
    renderFlashcard(list);
  }
  lucide.createIcons();
}
function goPage(p) { state.page = Math.max(1, p); renderVocab(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

function renderFlashcard(list) {
  if (!list.length) { document.getElementById('fcTotal').textContent = 0; document.getElementById('fcWord').textContent = 'Trống'; return; }
  if (state.fcIdx >= list.length) state.fcIdx = 0; if (state.fcIdx < 0) state.fcIdx = list.length - 1;
  const item = list[state.fcIdx]; const id = item.w + ':' + item.word;
  document.getElementById('fcIndex').textContent = state.fcIdx + 1;
  document.getElementById('fcTotal').textContent = list.length;
  document.getElementById('fcWeekBadge').textContent = item.w ? 'Week ' + item.w : 'Bổ sung';
  document.getElementById('fcPos').textContent = item.pos || 'academic';
  document.getElementById('fcWord').textContent = item.word;
  document.getElementById('fcIpa').textContent = item.ipa || '';
  document.getElementById('fcBackWord').textContent = item.word;
  document.getElementById('fcEnDef').textContent = item.en || '';
  document.getElementById('fcViDef').textContent = item.vi || '';
  document.getElementById('fcExEn').textContent = item.ex_en || '';
  document.getElementById('fcExVi').textContent = item.ex_vi || '';
  document.getElementById('fcSpeakResult').classList.add('hidden');
  document.getElementById('fcBookmarkBtn').className = 'p-2 rounded-xl ' + (state.bookmarks.includes(id) ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600');
  document.getElementById('fcMasterBtn').textContent = state.mastered.includes(id) ? 'Đã thuộc (Bấm bỏ)' : 'Đánh dấu đã thuộc';
  document.getElementById('flashcardInner').classList.toggle('rotate-y-180', state.fcFlipped);
}
function flipFlashcard() { state.fcFlipped = !state.fcFlipped; document.getElementById('flashcardInner').classList.toggle('rotate-y-180', state.fcFlipped); if (document.getElementById('fcAutoSpeakCheck').checked) { state.fcFlipped ? speakCurrentExample() : speakCurrentWord(); } }
function nextFlashcard() { state.fcIdx++; state.fcFlipped = false; renderVocab(); if (document.getElementById('fcAutoSpeakCheck').checked) speakCurrentWord(); }
function prevFlashcard() { state.fcIdx--; state.fcFlipped = false; renderVocab(); if (document.getElementById('fcAutoSpeakCheck').checked) speakCurrentWord(); }
function speakCurrentWord() { const l = getFilteredVocab(); if (l[state.fcIdx]) speakText(l[state.fcIdx].word); }
function speakCurrentExample() { const l = getFilteredVocab(); if (l[state.fcIdx]) speakText(l[state.fcIdx].ex_en || l[state.fcIdx].word); }
function toggleCurrentBookmark() { const l = getFilteredVocab(); if (l[state.fcIdx]) toggleBookmark(l[state.fcIdx].w + ':' + l[state.fcIdx].word); }
function toggleCurrentMastered() { const l = getFilteredVocab(); if (l[state.fcIdx]) toggleMastered(l[state.fcIdx].w + ':' + l[state.fcIdx].word); }
function shuffleFlashcards() { VOCAB_DATA = [...VOCAB_DATA].sort(() => Math.random() - 0.5); state.fcIdx = 0; state.fcFlipped = false; renderVocab(); showToast('Đã xáo trộn thẻ!'); }
function rateSRS(days) { const l = getFilteredVocab(); const it = l[state.fcIdx]; if (!it) return; state.srsDue[it.w + ':' + it.word] = Date.now() + days * 86400000; saveState(); showToast(`Hẹn ôn "${it.word}" sau ${days} ngày`); nextFlashcard(); }
function practiceSpeakCurrentWord() { const l = getFilteredVocab(); const it = l[state.fcIdx]; if (!it) return; runSpeechRecognition(it.word, (tr, pct) => { const r = document.getElementById('fcSpeakResult'); r.classList.remove('hidden'); r.className = 'text-xs font-semibold px-3 py-1 rounded-xl inline-block ' + (pct >= 80 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'); r.textContent = `"${tr}" — ${pct}%`; }); }

let playlistActive = false, playlistTimer = null;
function toggleAudioPlaylist() {
  const btn = document.getElementById('autoPlaylistBtn');
  if (playlistActive) { playlistActive = false; clearTimeout(playlistTimer); stopAllAudio(); btn.innerHTML = '<i data-lucide="headphones" class="w-3.5 h-3.5"></i><span>Nghe trang này</span>'; lucide.createIcons(); return; }
  const list = getFilteredVocab().slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
  if (!list.length) return;
  playlistActive = true; btn.innerHTML = '<i data-lucide="square" class="w-3.5 h-3.5"></i><span>Dừng</span>'; lucide.createIcons();
  let i = 0;
  const next = () => { if (!playlistActive || i >= list.length) { if (playlistActive) toggleAudioPlaylist(); return; } const it = list[i++]; speakText(it.ex_en ? `${it.word}. ${it.ex_en}` : it.word, () => { playlistTimer = setTimeout(next, 650); }); };
  next();
}

// Speaking Studio
let currentSpeakingItem = { w: 1, word: 'Mitigate', ipa: '/ˈmɪtɪɡeɪt/', vi: 'Làm giảm nhẹ', en: 'Make less severe', ex_en: 'Measures to mitigate pollution are essential.' };
let speakingTargetMode = 'word';

function sendToSpeakingStudio(id) { const f = VOCAB_DATA.find(v => (v.w + ':' + v.word) === id); if (f) { currentSpeakingItem = f; renderSpeakingStudio(); switchTab('speaking'); } }
function pickRandomSpeakingItem() { const p = VOCAB_DATA.filter(v => v.ex_en && v.ex_en.length > 15); if (p.length) currentSpeakingItem = p[Math.floor(Math.random() * p.length)]; document.getElementById('spFeedbackBox').classList.add('hidden'); renderSpeakingStudio(); }
function setSpeakingTargetMode(m) { speakingTargetMode = m; document.getElementById('spModeWordBtn').className = 'px-3 py-1.5 rounded-lg text-xs font-semibold ' + (m === 'word' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'); document.getElementById('spModeSentenceBtn').className = 'px-3 py-1.5 rounded-lg text-xs font-semibold ' + (m === 'sentence' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'); }
function renderSpeakingStudio() {
  document.getElementById('spWeekBadge').textContent = 'Week ' + currentSpeakingItem.w;
  document.getElementById('spWord').textContent = currentSpeakingItem.word;
  document.getElementById('spIpa').textContent = currentSpeakingItem.ipa || '';
  document.getElementById('spVi').textContent = currentSpeakingItem.vi || '';
  document.getElementById('spEn').textContent = currentSpeakingItem.en || '';
  document.getElementById('spExEn').textContent = currentSpeakingItem.ex_en || currentSpeakingItem.word;
  document.getElementById('spExVi').textContent = currentSpeakingItem.ex_vi || '';
}
function normalizeWords(s) { return (s || '').toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean); }
function runSpeechRecognition(targetText, cb) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showToast('Trình duyệt chưa hỗ trợ nhận diện giọng nói. Hãy dùng nút Ghi âm nhé!'); return; }
  const rec = new SR(); rec.lang = 'en-US'; rec.interimResults = false;
  const btn = document.getElementById('spMicBtn'), txt = document.getElementById('spMicBtnText');
  if (btn) btn.classList.add('mic-recording'); if (txt) txt.textContent = 'Đang nghe...';
  rec.onresult = (ev) => {
    const tr = ev.results[0][0].transcript;
    const tw = normalizeWords(targetText), sw = normalizeWords(tr);
    let m = 0; tw.forEach(w => { if (sw.includes(w)) m++; });
    const pct = tw.length ? Math.round((m / tw.length) * 100) : 0;
    state.speakingScores.push(pct); logStudyActivity(1); saveState(); updateKPIs();
    cb(tr, pct, tw, sw);
  };
  rec.onerror = () => showToast('Chưa nghe rõ hoặc chưa cấp quyền Micro.');
  rec.onend = () => { if (btn) btn.classList.remove('mic-recording'); if (txt) txt.textContent = 'Bấm để Nói & Chấm điểm'; };
  try { rec.start(); } catch (e) {}
}
function startSpeakingRecognition() {
  const target = speakingTargetMode === 'sentence' ? (currentSpeakingItem.ex_en || currentSpeakingItem.word) : currentSpeakingItem.word;
  runSpeechRecognition(target, (tr, pct, tw, sw) => {
    const box = document.getElementById('spFeedbackBox'), badge = document.getElementById('spScoreBadge');
    box.classList.remove('hidden');
    box.className = 'p-4 rounded-2xl border space-y-2 ' + (pct >= 80 ? 'border-emerald-200 bg-emerald-50/70' : 'border-amber-200 bg-amber-50/70');
    badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-extrabold text-white ' + (pct >= 80 ? 'bg-emerald-600' : 'bg-amber-500');
    badge.textContent = pct + '%';
    document.getElementById('spTranscript').textContent = tr;
    document.getElementById('spWordDiff').innerHTML = tw.map(w => `<span class="px-2 py-0.5 rounded text-xs font-semibold ${sw.includes(w) ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'}">${escapeHtml(w)}</span>`).join('');
  });
}
let mediaRecorder = null, recChunks = [], isRec = false;
async function toggleVoiceRecorder() {
  const btn = document.getElementById('recBtn'), txt = document.getElementById('recBtnText');
  if (isRec && mediaRecorder) { mediaRecorder.stop(); isRec = false; btn.classList.remove('mic-recording'); txt.textContent = 'Ghi âm tự nghe lại'; return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { showToast('Không hỗ trợ ghi âm.'); return; }
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    recChunks = []; mediaRecorder = new MediaRecorder(st);
    mediaRecorder.ondataavailable = e => { if (e.data.size > 0) recChunks.push(e.data); };
    mediaRecorder.onstop = () => {
      document.getElementById('recAudioEl').src = URL.createObjectURL(new Blob(recChunks, { type: 'audio/webm' }));
      document.getElementById('recPlaybackBox').classList.remove('hidden');
      st.getTracks().forEach(t => t.stop());
    };
    mediaRecorder.start(); isRec = true; btn.classList.add('mic-recording'); txt.textContent = 'Đang ghi (Bấm dừng)';
  } catch (e) { showToast('Không thể truy cập Micro.'); }
}

const CUE_CARDS = [
  { topic: 'Describe an environmental problem in your country.', bullets: ['What the problem is', 'What causes it', 'How it affects people', 'What can mitigate it'], vocab: 'mitigate, enact, biodegradable, sustainable' },
  { topic: 'Describe a piece of news that you recently read.', bullets: ['What it was about', 'Where you read it', 'Who was involved', 'Why it was memorable'], vocab: 'pervasive, credible, manifest, verify' },
  { topic: 'Describe an important decision you made.', bullets: ['What the decision was', 'When you made it', 'How you decided', 'How you felt'], vocab: 'concur, permanent, restrain, astute' }
];
let cueIdx = 0, cueTimerId = null;
function nextCueCard() { cueIdx = (cueIdx + 1) % CUE_CARDS.length; renderCueCard(); }
function renderCueCard() { const c = CUE_CARDS[cueIdx]; document.getElementById('cueCardBox').innerHTML = `<p class="font-bold text-slate-900">${escapeHtml(c.topic)}</p><ul class="list-disc pl-5 text-slate-700">${c.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}</ul><p class="text-[11px] text-indigo-700"><strong>Từ gợi ý:</strong> ${escapeHtml(c.vocab)}</p>`; }
function startCueTimer(sec, lbl) {
  clearInterval(cueTimerId); let left = sec;
  const badge = document.getElementById('cueTimerBadge');
  const fmt = s => String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
  badge.textContent = lbl + ': ' + fmt(left);
  cueTimerId = setInterval(() => { if (left > 0) { left--; badge.textContent = lbl + ': ' + fmt(left); } else { clearInterval(cueTimerId); playPomoChime(); badge.textContent = lbl + ': Hết giờ!'; } }, 1000);
}

let dictItem = null, dictScore = 0;
function nextDictationWord() { const p = VOCAB_DATA.filter(v => v.word.length >= 4 && !v.word.includes(' ')); if (!p.length) return; dictItem = p[Math.floor(Math.random() * p.length)]; document.getElementById('dictHintVi').textContent = dictItem.vi; document.getElementById('dictInput').value = ''; document.getElementById('dictFeedback').classList.add('hidden'); }
function playDictationAudio() { if (dictItem) speakText(dictItem.word); }
function checkDictation(e) {
  e.preventDefault(); if (!dictItem) return;
  const val = document.getElementById('dictInput').value.trim().toLowerCase(), fb = document.getElementById('dictFeedback');
  fb.classList.remove('hidden');
  if (val === dictItem.word.toLowerCase()) { dictScore++; document.getElementById('dictScore').textContent = dictScore; fb.className = 'p-3 rounded-xl text-xs font-medium bg-emerald-50 text-emerald-800'; fb.textContent = `Chính xác: "${dictItem.word}"`; logStudyActivity(1); }
  else { fb.className = 'p-3 rounded-xl text-xs font-medium bg-rose-50 text-rose-800'; fb.textContent = `Đáp án là "${dictItem.word}"`; }
}

let lqTarget = null, lqOpts = [], lqPicked = null;
function nextListeningQuiz() { const p = VOCAB_DATA.filter(v => v.vi && v.vi.length > 3); if (p.length < 4) return; lqTarget = p[Math.floor(Math.random() * p.length)]; lqOpts = [lqTarget, ...p.filter(x => x.word !== lqTarget.word).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5); lqPicked = null; renderListeningQuiz(); }
function playListeningQuizAudio() { if (lqTarget) speakText(lqTarget.word); }
function pickListeningQuiz(w) { if (lqPicked) return; lqPicked = w; renderListeningQuiz(); }
function renderListeningQuiz() {
  document.getElementById('listenQuizOptions').innerHTML = lqOpts.map(o => {
    let cls = 'border-slate-200 bg-white text-slate-700';
    if (lqPicked) cls = o.word === lqTarget.word ? 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold' : (o.word === lqPicked ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-slate-100 text-slate-400');
    return `<button onclick="pickListeningQuiz('${escapeHtml(o.word).replace(/'/g, "\\'")}')" class="text-left px-3 py-2 rounded-xl border text-xs ${cls}">${escapeHtml(o.vi)}${lqPicked && o.word === lqTarget.word ? ' (' + escapeHtml(o.word) + ')' : ''}</button>`;
  }).join('');
}

// Grammar, Idioms, Irregular Verbs
let currentGrammarLvl = 'B1', grammarAns = {};
function loadGrammarQuiz(lvl) {
  currentGrammarLvl = lvl; grammarAns = {};
  document.querySelectorAll('.glvl-btn').forEach(b => {
    b.className = 'glvl-btn px-3 py-1.5 rounded-lg text-xs font-semibold ' + (b.dataset.glvl === lvl ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700');
  });
  renderGrammarQuiz();
}
function pickGrammarOpt(idx, opt) {
  if (grammarAns[idx]) return;
  grammarAns[idx] = opt;
  const qs = GRAMMAR_QUIZZES[currentGrammarLvl] || [];
  if (qs[idx] && opt === qs[idx].ans) logStudyActivity(1);
  renderGrammarQuiz();
}
function renderGrammarQuiz() {
  const qs = GRAMMAR_QUIZZES[currentGrammarLvl] || [];
  document.getElementById('grammarQuizBox').innerHTML = qs.map((q, idx) => {
    const ch = grammarAns[idx];
    return `<div class="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
      <p class="text-xs sm:text-sm font-bold text-slate-900">${idx + 1}. ${escapeHtml(q.q)}</p>
      <div class="grid grid-cols-2 gap-1.5">${q.opts.map(o => `<button onclick="pickGrammarOpt(${idx}, '${escapeHtml(o).replace(/'/g, "\\'")}')" class="text-left px-2.5 py-1.5 rounded-lg border text-xs ${ch ? (o === q.ans ? 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold' : (o === ch ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-slate-200 text-slate-400')) : 'border-slate-200 bg-white hover:border-indigo-400'}">${escapeHtml(o)}</button>`).join('')}</div>
      ${ch ? `<p class="text-[11px] text-indigo-700 font-medium">${escapeHtml(q.exp)}</p>` : ''}
    </div>`;
  }).join('');
}

function renderIdioms() {
  const box = document.getElementById('idiomsGrid');
  if (!box) return;
  box.innerHTML = IDIOMS_DATA.map(i => `
    <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1">
      <div class="flex items-center justify-between gap-2">
        <strong class="text-xs sm:text-sm text-slate-900">${escapeHtml(i.idiom)}</strong>
        <button onclick="speakText('${escapeHtml(i.ex).replace(/'/g, "\\'")}')" class="text-indigo-600"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i></button>
      </div>
      <div class="text-xs font-semibold text-indigo-700">${escapeHtml(i.vi)}</div>
      <div class="text-xs italic text-slate-600">"${escapeHtml(i.ex)}"</div>
    </div>`).join('');
  lucide.createIcons();
}

function renderIrregularVerbs() {
  const box = document.getElementById('irregTable');
  if (!box) return;
  const q = (document.getElementById('irregSearch')?.value || '').trim().toLowerCase();
  const rows = q ? IRREGULAR_VERBS.filter(r => r.join(' ').toLowerCase().includes(q)) : IRREGULAR_VERBS;
  box.innerHTML = rows.map(r => `
    <div class="grid grid-cols-4 gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100 items-center">
      <strong class="font-mono text-indigo-700">${r[0]}</strong>
      <span class="font-mono">${r[1]}</span>
      <span class="font-mono">${r[2]}</span>
      <span class="text-slate-600 truncate">${r[3]}</span>
    </div>`).join('');
}

// Roots, Analyzer & Phrasal Verbs
let activeRootCat = 'all';
function renderRoots() {
  const list = activeRootCat === 'all' ? ROOTS_DATA : ROOTS_DATA.filter(r => r.cat === activeRootCat);
  document.getElementById('rootsGrid').innerHTML = list.map(r => `<div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2"><div class="flex justify-between"><span class="font-extrabold font-mono text-slate-900">${escapeHtml(r.title)}</span><span class="text-[11px] font-semibold text-indigo-600">${r.cat}</span></div><p class="text-xs text-slate-700">${escapeHtml(r.meaning)}</p><div class="flex flex-wrap gap-1 pt-1">${r.examples.map(ex => `<button onclick="jumpToVocabSearch('${escapeHtml(ex)}')" class="px-2 py-0.5 rounded bg-white border border-slate-200 text-xs hover:border-indigo-400">${escapeHtml(ex)}</button>`).join('')}</div></div>`).join('');
}
function jumpToVocabSearch(w) { switchTab('vocab'); setVocabMode('grid'); document.getElementById('vocabSearch').value = w; document.getElementById('weekFilter').value = 'all'; state.page = 1; renderVocab(); }
document.querySelectorAll('.root-cat-btn').forEach(b => b.addEventListener('click', () => { activeRootCat = b.dataset.cat; document.querySelectorAll('.root-cat-btn').forEach(x => x.className = 'root-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold ' + (x.dataset.cat === activeRootCat ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700')); renderRoots(); }));

function fillSampleAcademicText() { document.getElementById('analyzerInput').value = 'Although the water shortage is abating, governments must enact sustainable policies to mitigate future environmental risks. Some critics concur that temporary measures will not suffice, and only permanent reforms can restrain excessive consumption.'; }
function analyzeAcademicText() {
  const raw = document.getElementById('analyzerInput').value.trim(); if (!raw) return;
  const map = {}; VOCAB_DATA.forEach(v => { if (!map[v.word.toLowerCase()]) map[v.word.toLowerCase()] = v; });
  let total = 0; const found = [], seen = new Set();
  const html = raw.split(/(\b[A-Za-z]+\b)/).map(t => {
    if (/^[A-Za-z]+$/.test(t)) {
      total++; const low = t.toLowerCase(); const m = map[low] || map[low.replace(/(s|es|ed|ing)$/, '')];
      if (m) { if (!seen.has(m.word)) { seen.add(m.word); found.push(m); } return `<mark class="px-1 rounded bg-indigo-100 text-indigo-800 font-semibold">${escapeHtml(t)}</mark>`; }
    }
    return escapeHtml(t);
  }).join('');
  document.getElementById('analyzerStats').textContent = `${found.length} từ học thuật / ${total} từ (~${total ? Math.round((found.length / total) * 100) : 0}%)`;
  const out = document.getElementById('analyzerOutput'); out.classList.remove('hidden');
  out.innerHTML = `<div>${html}</div>` + (found.length ? `<div class="pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2">${found.map(m => `<div class="p-2 rounded bg-white border border-slate-200 text-xs"><strong>${escapeHtml(m.word)}</strong>: ${escapeHtml(m.vi)}</div>`).join('')}</div>` : '');
}

const PHRASAL_DATA = [
  { lvl: 'B1', phrase: 'catch up with', vi: 'Bắt kịp', ex: 'He worked hard to catch up with the class.' },
  { lvl: 'B1', phrase: 'put off', vi: 'Trì hoãn', ex: 'Never put off until tomorrow what you can do today.' },
  { lvl: 'B2', phrase: 'bring about', vi: 'Mang lại thay đổi', ex: 'New technologies have brought about major changes.' },
  { lvl: 'B2', phrase: 'cut down on', vi: 'Cắt giảm', ex: 'We must cut down on single-use plastics.' },
  { lvl: 'C1-C2', phrase: 'stem from', vi: 'Bắt nguồn từ', ex: 'Many urban issues stem from rapid growth.' },
  { lvl: 'C1-C2', phrase: 'bridge the gap', vi: 'Thu hẹp khoảng cách', ex: 'Education helps bridge the gap between rich and poor.' }
];
function renderPhrasalLab(lvl) {
  document.querySelectorAll('.pv-btn').forEach(b => b.className = 'pv-btn px-2.5 py-1 rounded-lg text-xs font-semibold ' + (b.dataset.lvl === lvl ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'));
  const items = lvl === 'all' ? PHRASAL_DATA : PHRASAL_DATA.filter(p => p.lvl === lvl);
  document.getElementById('phrasalLabGrid').innerHTML = items.map(p => `<div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1"><div class="flex justify-between"><strong class="text-sm">${escapeHtml(p.phrase)}</strong><button onclick="speakText('${escapeHtml(p.ex).replace(/'/g, "\\'")}')" class="text-indigo-600"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i></button></div><p class="text-xs font-semibold text-indigo-700">${escapeHtml(p.vi)} (${p.lvl})</p><p class="text-xs italic text-slate-600">"${escapeHtml(p.ex)}"</p></div>`).join('');
  lucide.createIcons();
}

// Practice Sub-modules
let currentQuiz = [], quizAnswers = {};
function startNewQuiz() {
  const p = VOCAB_DATA.filter(v => v.vi && v.vi.length > 3);
  if (p.length < 4) return;
  currentQuiz = [...p].sort(() => Math.random() - 0.5).slice(0, 10).map((target, qIdx) => ({ qIdx, target, options: [target, ...p.filter(x => x.word !== target.word).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5) }));
  quizAnswers = {}; renderQuiz();
}
function selectQuizOption(qIdx, w) {
  if (quizAnswers[qIdx]) return; quizAnswers[qIdx] = w;
  if (w !== currentQuiz[qIdx].target.word) {
    const wid = currentQuiz[qIdx].target.w + ':' + currentQuiz[qIdx].target.word;
    if (!state.weakWords.includes(wid)) state.weakWords.push(wid);
  }
  if (Object.keys(quizAnswers).length === currentQuiz.length) {
    const pct = Math.round((currentQuiz.filter(q => quizAnswers[q.qIdx] === q.target.word).length / currentQuiz.length) * 100);
    if (pct > state.bestQuiz) state.bestQuiz = pct;
    logStudyActivity(3); saveState(); updateKPIs(); showToast('Hoàn thành Quiz: ' + pct + '%');
  }
  renderQuiz();
}
function renderQuiz() {
  document.getElementById('quizContainer').innerHTML = currentQuiz.map((q, i) => {
    const ch = quizAnswers[q.qIdx];
    return `<div class="p-3.5 rounded-xl border border-slate-200 space-y-2"><p class="text-xs sm:text-sm font-bold">Câu ${i+1}: <span class="text-indigo-600">${escapeHtml(q.target.word)}</span></p><div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${q.options.map(o => `<button onclick="selectQuizOption(${q.qIdx}, '${escapeHtml(o.word).replace(/'/g, "\\'")}')" class="text-left px-3 py-1.5 rounded-lg border text-xs ${ch ? (o.word === q.target.word ? 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold' : (o.word === ch ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-slate-100 text-slate-400')) : 'border-slate-200 bg-white hover:border-indigo-300'}">${escapeHtml(o.vi)}</button>`).join('')}</div></div>`;
  }).join('');
}

let blitzSec = 60, blitzScore = 0, blitzCombo = 0, blitzTimerId = null, blitzTarget = null, blitzOpts = [];
function startBlitzGame() {
  clearInterval(blitzTimerId); blitzSec = 60; blitzScore = 0; blitzCombo = 0;
  document.getElementById('blitzArea').classList.remove('hidden'); nextBlitzQuestion();
  blitzTimerId = setInterval(() => {
    if (blitzSec > 0) { blitzSec--; document.getElementById('blitzTimer').textContent = blitzSec + 's'; }
    else { clearInterval(blitzTimerId); if (blitzScore > state.blitzBest) { state.blitzBest = blitzScore; saveState(); updateKPIs(); } document.getElementById('blitzArea').innerHTML = `<p class="font-bold text-orange-600">Hết giờ! Điểm: ${blitzScore}</p>`; }
  }, 1000);
}
function nextBlitzQuestion() { const p = VOCAB_DATA.filter(v => v.vi && v.vi.length > 3); if (p.length < 2) return; blitzTarget = p[Math.floor(Math.random() * p.length)]; const o = p.filter(x => x.word !== blitzTarget.word)[Math.floor(Math.random() * (p.length - 1))]; blitzOpts = [blitzTarget, o].sort(() => Math.random() - 0.5); document.getElementById('blitzArea').innerHTML = `<div class="text-xs font-bold flex justify-between"><span>Điểm: ${blitzScore}</span><span>Combo x${Math.min(4, Math.max(1, blitzCombo))}</span></div><div class="text-lg font-extrabold">${escapeHtml(blitzTarget.word)}</div><div class="grid grid-cols-2 gap-2">${blitzOpts.map(x => `<button onclick="pickBlitz('${escapeHtml(x.word).replace(/'/g, "\\'")}')" class="p-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold">${escapeHtml(x.vi)}</button>`).join('')}</div>`; }
function pickBlitz(w) { if (blitzSec <= 0) return; if (w === blitzTarget.word) { blitzCombo++; blitzScore += 10 * Math.min(4, blitzCombo); } else blitzCombo = 0; nextBlitzQuestion(); }

let examQs = [], examChoices = {}, examSec = 300, examTimer = null, examDone = false;
function startMiniExam() {
  clearInterval(examTimer); examSec = 300; examDone = false; examChoices = {};
  const p = VOCAB_DATA.filter(v => v.vi && v.vi.length > 3);
  if (p.length < 4) return;
  examQs = [...p].sort(() => Math.random() - 0.5).slice(0, 15).map((target, idx) => ({ idx, target, options: [target, ...p.filter(x => x.word !== target.word).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5) }));
  document.getElementById('miniExamArea').classList.remove('hidden');
  examTimer = setInterval(() => { if (examSec > 0 && !examDone) { examSec--; document.getElementById('examTimerBadge').textContent = String(Math.floor(examSec/60)).padStart(2,'0') + ':' + String(examSec%60).padStart(2,'0'); } else if (!examDone) submitMiniExam(); }, 1000);
  renderMiniExam();
}
function pickExamChoice(i, w) { if (!examDone) { examChoices[i] = w; renderMiniExam(); } }
function submitMiniExam() {
  examDone = true;
  clearInterval(examTimer);
  logStudyActivity(4);
  const right = examQs.filter(q => examChoices[q.idx] === q.target.word).length;
  if (currentUser) {
    state.bestQuiz = Math.max(state.bestQuiz || 0, right);
    state.quizHistory = state.quizHistory || [];
    state.quizHistory.unshift({ title: 'Thi thử 15 câu', score: right, total: 15, ts: Date.now() });
    if (typeof awardXp === 'function') awardXp(right * 5);
    saveState();
    syncProgressToServer(true);
    showToast(`✅ Đã tự động lưu kết quả (${right}/15) vào tài khoản!`);
  }
  renderMiniExam();
}
function renderMiniExam() {
  const right = examQs.filter(q => examChoices[q.idx] === q.target.word).length;
  const saveBanner = examDone
    ? (currentUser
        ? `<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs text-center">✅ Kết quả: ${right}/15 — Đã tự động lưu vào tài khoản ${escapeHtml(currentUser.name)}!</div>`
        : `<div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-center space-y-2"><div class="font-bold text-xs text-amber-900">Kết quả bài làm thử: ${right}/15</div><button onclick="savePendingPracticeAndAuth(${right}, 15, 'Thi thử 15 câu')" class="px-4 py-2 rounded-xl bg-[#0D7A5F] hover:bg-[#0A624C] text-white text-xs font-bold shadow-sm">💾 Lưu kết quả vào tài khoản (Đăng nhập / Đăng ký)</button></div>`)
    : '';
  document.getElementById('miniExamArea').innerHTML = saveBanner + examQs.map((q, i) => `<div class="p-2.5 rounded-xl border border-slate-200 space-y-1.5"><div class="text-xs font-bold">${i+1}. ${escapeHtml(q.target.word)}</div><div class="grid grid-cols-2 gap-1">${q.options.map(o => `<button onclick="pickExamChoice(${q.idx}, '${escapeHtml(o.word).replace(/'/g, "\\'")}')" class="text-left px-2 py-1 rounded border text-[11px] ${examDone ? (o.word===q.target.word?'bg-emerald-50 border-emerald-500':(examChoices[q.idx]===o.word?'bg-rose-50 border-rose-400':'')) : (examChoices[q.idx]===o.word?'bg-indigo-50 border-indigo-500':'bg-white border-slate-200')}">${escapeHtml(o.vi)}</button>`).join('')}</div></div>`).join('') + (!examDone ? `<button onclick="submitMiniExam()" class="w-full py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Nộp bài</button>` : '');
}

let matchPairs = [], selLeft = null, matchedW = [];
function startMatchingGame() { matchPairs = [...VOCAB_DATA.filter(v => v.vi && v.vi.length < 65)].sort(() => Math.random() - 0.5).slice(0, 5); selLeft = null; matchedW = []; renderMatchingBoard(); }
function selectMatchLeft(w) { if (!matchedW.includes(w)) { selLeft = w; renderMatchingBoard(); } }
function selectMatchRight(w) { if (!selLeft || matchedW.includes(w)) return; if (selLeft === w) { matchedW.push(w); selLeft = null; if (matchedW.length === 5) showToast('Ghép đúng cả 5 cặp!'); } else { showToast('Chưa khớp!'); selLeft = null; } renderMatchingBoard(); }
function renderMatchingBoard() {
  document.getElementById('matchCount').textContent = matchedW.length;
  const l = matchPairs.map(p => `<button onclick="selectMatchLeft('${escapeHtml(p.word).replace(/'/g, "\\'")}')" class="w-full text-left px-3 py-2 rounded-xl border text-xs font-bold ${matchedW.includes(p.word)?'bg-emerald-50 text-emerald-700 opacity-50':(selLeft===p.word?'bg-indigo-600 text-white':'bg-white border-slate-200')}">${escapeHtml(p.word)}</button>`).join('');
  const r = [...matchPairs].sort((a,b) => a.vi.localeCompare(b.vi)).map(p => `<button onclick="selectMatchRight('${escapeHtml(p.word).replace(/'/g, "\\'")}')" class="w-full text-left px-3 py-2 rounded-xl border text-xs ${matchedW.includes(p.word)?'bg-emerald-50 text-emerald-700 opacity-50':'bg-slate-50 border-slate-200'}">${escapeHtml(p.vi)}</button>`).join('');
  document.getElementById('matchingBoard').innerHTML = `<div class="space-y-1.5">${l}</div><div class="space-y-1.5">${r}</div>`;
}

let currentCloze = null;
function startClozeQuestion() {
  const p = VOCAB_DATA.filter(v => v.ex_en && v.ex_en.toLowerCase().includes(v.word.toLowerCase())); if (!p.length) return;
  const t = p[Math.floor(Math.random() * p.length)];
  const opts = [t, ...VOCAB_DATA.filter(v => v.word !== t.word).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
  currentCloze = { t, opts, blanked: t.ex_en.replace(new RegExp('\\b' + t.word.replace(/[^a-zA-Z0-9\s-]/g, '') + '[a-z]*\\b', 'i'), '_______'), ans: null };
  renderClozeBox();
}
function answerCloze(w) { if (currentCloze && !currentCloze.ans) { currentCloze.ans = w; renderClozeBox(); } }
function renderClozeBox() {
  if (!currentCloze) return;
  document.getElementById('clozeBox').innerHTML = `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs italic">"${escapeHtml(currentCloze.blanked)}"</div><div class="grid grid-cols-2 gap-2">${currentCloze.opts.map(o => `<button onclick="answerCloze('${escapeHtml(o.word).replace(/'/g, "\\'")}')" class="px-3 py-2 rounded-xl border text-xs font-semibold ${currentCloze.ans?(o.word===currentCloze.t.word?'bg-emerald-50 border-emerald-500 text-emerald-800':(o.word===currentCloze.ans?'bg-rose-50 border-rose-400':'')):'bg-white border-slate-200'}">${escapeHtml(o.word)}</button>`).join('')}</div>`;
}

let scrambleTarget = null, scrambleTokens = [], scrambleChosen = [];
function startScrambleGame() {
  const p = VOCAB_DATA.filter(v => v.ex_en && v.ex_en.split(/\s+/).length >= 5 && v.ex_en.split(/\s+/).length <= 12); if (!p.length) return;
  scrambleTarget = p[Math.floor(Math.random() * p.length)];
  scrambleTokens = scrambleTarget.ex_en.trim().split(/\s+/).map((t, i) => ({ id: i, text: t })).sort(() => Math.random() - 0.5);
  scrambleChosen = []; renderScrambleArea();
}
function pickScrambleToken(id) { if (!scrambleChosen.some(x => x.id === id)) { scrambleChosen.push(scrambleTokens.find(x => x.id === id)); renderScrambleArea(); } }
function removeScrambleToken(id) { scrambleChosen = scrambleChosen.filter(x => x.id !== id); renderScrambleArea(); }
function renderScrambleArea() {
  if (!scrambleTarget) return;
  const done = scrambleChosen.length === scrambleTokens.length, ok = done && scrambleChosen.map(x => x.text).join(' ') === scrambleTarget.ex_en.trim();
  document.getElementById('scrambleArea').innerHTML = `${scrambleTarget.ex_vi?`<p class="text-xs text-slate-500">${escapeHtml(scrambleTarget.ex_vi)}</p>`:''}<div class="min-h-[44px] p-2.5 rounded-xl border bg-slate-50 flex flex-wrap gap-1">${scrambleChosen.map(t => `<button onclick="removeScrambleToken(${t.id})" class="px-2 py-1 rounded bg-indigo-600 text-white text-xs">${escapeHtml(t.text)}</button>`).join('')}</div><div class="flex flex-wrap gap-1">${scrambleTokens.map(t => `<button onclick="pickScrambleToken(${t.id})" ${scrambleChosen.some(x=>x.id===t.id)?'disabled':''} class="px-2 py-1 rounded border bg-white text-xs disabled:opacity-30">${escapeHtml(t.text)}</button>`).join('')}</div>${done?`<p class="text-xs font-bold ${ok?'text-emerald-700':'text-rose-700'}">${ok?'Chính xác!':'Câu chuẩn: '+escapeHtml(scrambleTarget.ex_en)}</p>`:''}`;
}

const ANALOGY_QS = [
  { pair: 'TEMPERATURE : THERMOMETER', vi: 'Đại lượng : Dụng cụ đo', options: ['NEEDLE : STITCH', 'ODOMETER : DISTANCE', 'DAM : FLOW', 'ROBIN : BIRD'], ans: 'ODOMETER : DISTANCE' },
  { pair: 'DAM : FLOW', vi: 'Vật cản : Chuyển động', options: ['BRAKE : MOTION', 'MINE : COAL', 'PAINTER : EASEL', 'PEBBLE : STONE'], ans: 'BRAKE : MOTION' },
  { pair: 'LITERATE : READ', vi: 'Tính từ : Khả năng', options: ['AUDIBLE : HEAR', 'ILLNESS : ABSENCE', 'WATCHMAN : THEFT', 'SPADE : DIGGING'], ans: 'AUDIBLE : HEAR' }
];
let analogyIdx = 0, analogyPicked = null;
function nextAnalogySet() { analogyIdx = (analogyIdx + 1) % ANALOGY_QS.length; analogyPicked = null; renderAnalogyBox(); }
function pickAnalogy(o) { if (!analogyPicked) { analogyPicked = o; renderAnalogyBox(); } }
function renderAnalogyBox() { const q = ANALOGY_QS[analogyIdx]; document.getElementById('analogyBox').innerHTML = `<div class="p-3 rounded-xl bg-violet-50 border border-violet-200 font-mono text-xs font-bold text-violet-900">${q.pair} (${q.vi})</div><div class="grid grid-cols-2 gap-1.5">${q.options.map(o => `<button onclick="pickAnalogy('${o}')" class="px-2.5 py-2 rounded-xl border text-xs font-mono ${analogyPicked?(o===q.ans?'bg-emerald-50 border-emerald-500 font-bold':(o===analogyPicked?'bg-rose-50 border-rose-400':'')):'bg-white border-slate-200'}">${o}</button>`).join('')}</div>`; }

// Multi-Passage Reading
function renderReadingPassage() {
  const key = document.getElementById('readingPassageSelect').value || 'air';
  const p = READING_PASSAGES[key] || READING_PASSAGES.air;
  document.getElementById('readingPassageBody').innerHTML = p.paragraphs.map(par => `<p>${par}</p>`).join('');
  document.getElementById('readingQuestionsBox').innerHTML = p.questions.map(i => `<div class="p-2.5 rounded-xl border border-slate-200 flex justify-between gap-2"><span>${i.q}</span><select id="rq_${i.id}" class="px-2 py-1 rounded border text-xs font-bold"><option value="">...</option><option value="TRUE">TRUE</option><option value="FALSE">FALSE</option><option value="NOT GIVEN">NG</option></select></div>`).join('');
  document.getElementById('readingFeedback').classList.add('hidden');
}
function checkReadingTFNG() {
  const key = document.getElementById('readingPassageSelect').value || 'air';
  const p = READING_PASSAGES[key] || READING_PASSAGES.air;
  let ok = 0;
  p.questions.forEach(i => { if (document.getElementById('rq_'+i.id).value === i.ans) ok++; });
  const fb = document.getElementById('readingFeedback'); fb.classList.remove('hidden');
  fb.className = 'p-3 rounded-xl text-xs font-medium bg-emerald-50 text-emerald-800';
  fb.textContent = `Đúng ${ok}/${p.questions.length} câu (${p.questions.map(x => x.id + ': ' + x.ans).join(', ')}).`;
  if (ok === p.questions.length) {
    if (!state.readingDone.includes(key)) state.readingDone.push(key);
    logStudyActivity(2); saveState();
  }
}

function renderEnvExercise() { const opts = ['enact', 'craft', 'respects', 'expecting', 'dispose']; const mk = i => `<select id="envQ${i}" class="mx-1 px-1.5 py-0.5 rounded border border-indigo-300 text-xs font-bold"><option value="">(${i})</option>${opts.map(o => `<option value="${o}">${o}</option>`).join('')}</select>`; document.getElementById('envExerciseBox').innerHTML = `Sure, the government has the power to ${mk(1)} laws and ${mk(2)} policies but how good is the law if nobody ${mk(3)} it. We cannot go on ${mk(4)} the government to clean up if only we ${mk(5)} things properly.`; }
function checkEnvExercise() { const ans = {1:'enact',2:'craft',3:'respects',4:'expecting',5:'dispose'}; let ok=0; for(let i=1;i<=5;i++) if(document.getElementById('envQ'+i).value===ans[i]) ok++; const fb=document.getElementById('envExerciseFeedback'); fb.classList.remove('hidden'); fb.className='text-xs p-2.5 rounded-xl bg-emerald-50 text-emerald-800'; fb.textContent=`Đúng ${ok}/5 câu!`; }

// Writing Lab
const WRITING_PROMPTS = {
  env: { prompt: 'Discuss whether governments or individuals are more responsible for protecting the environment.', words: ['mitigate','sustainable','enact','dispose'] },
  media: { prompt: 'Do the advantages of news media influence outweigh the disadvantages?', words: ['pervasive','credible','manifest','verify'] },
  law: { prompt: 'Strict punishments are the best way to deter crime. Agree or disagree?', words: ['prohibit','restrain','exonerate','censure'] },
  life: { prompt: 'Modern lifestyles cause stress and social isolation. Causes and solutions?', words: ['alleviate','reserved','withdrawn','suffice'] }
};
function updateWritingPrompt() { const d = WRITING_PROMPTS[document.getElementById('writingPromptSelect').value] || WRITING_PROMPTS.env; document.getElementById('writingPromptBox').textContent = d.prompt; document.getElementById('writingVocabChips').innerHTML = d.words.map(w => `<button type="button" onclick="insertWritingWord('${w}')" class="px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold">+ ${w}</button>`).join(''); }
function insertWritingWord(w) { const ed = document.getElementById('writingEditor'); ed.value += (ed.value && !ed.value.endsWith(' ') ? ' ' : '') + w + ' '; updateWritingStats(); }
function updateWritingStats() { const t = document.getElementById('writingEditor').value.trim(); document.getElementById('writingWordCount').textContent = t ? t.split(/\s+/).length : 0; }
function checkWritingAcademicWords() { const t = document.getElementById('writingEditor').value.toLowerCase(), m = []; BASE_VOCAB_DATA.forEach(v => { const w = v.word.toLowerCase(); if (w.length >= 4 && !m.includes(v.word) && new RegExp('\\b' + w + '[a-z]*\\b').test(t)) m.push(v.word); }); const fb = document.getElementById('writingFeedback'); fb.classList.remove('hidden'); fb.textContent = m.length ? `Đã dùng ${m.length} từ học thuật: ${m.join(', ')}` : 'Hãy thử dùng thêm các từ gợi ý!'; }

async function submitEssayToServer() {
  const text = document.getElementById('writingEditor').value.trim();
  const promptKey = document.getElementById('writingPromptSelect').value;
  if (text.split(/\s+/).length < 10) return showToast('Vui lòng viết ít nhất 10 từ trước khi nộp.');
  if (!currentUser) {
    openAuthModal();
    return showToast('Đăng nhập để lưu bài viết lên máy chủ!');
  }
  try {
    const res = await apiFetch('/api/writing/submit', {
      method: 'POST',
      body: JSON.stringify({ text, promptKey })
    });
    const data = await res.json();
    if (!res.ok) return showToast(data.error || 'Không thể nộp bài');
    state.essays = data.essays || [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const fb = document.getElementById('writingFeedback');
    fb.classList.remove('hidden');
    fb.innerHTML = `<strong>Band dự kiến: ${escapeHtml(data.essay.estimatedBand)}</strong> • ${data.essay.wordCount} từ • Từ học thuật: ${data.essay.academicWords.join(', ') || 'Chưa có'}`;
    renderEssayHistory();
    updateKPIs();
    loadLeaderboard();
    showToast('Đã chấm & lưu bài viết lên máy chủ!');
  } catch (e) {
    showToast('Lỗi kết nối máy chủ.');
  }
}

function renderEssayHistory() {
  const box = document.getElementById('essayHistoryList');
  if (!box) return;
  const list = state.essays || [];
  box.innerHTML = list.length ? list.map(es => `
    <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
      <div class="min-w-0">
        <div class="font-bold text-slate-800 truncate">${escapeHtml(es.promptKey.toUpperCase())} • Band ${escapeHtml(es.estimatedBand)} (${es.wordCount} từ)</div>
        <div class="text-[11px] text-slate-500 truncate">${escapeHtml(es.text.slice(0, 70))}...</div>
      </div>
      <span class="text-[10px] text-slate-400 shrink-0">${(es.createdAt || '').slice(0, 10)}</span>
    </div>`).join('') : 'Chưa có bài viết nào.';
}

// 30 Days
function renderThirtyDays() {
  document.getElementById('thirtyDaysList').innerHTML = THIRTY_DAYS.map(d => {
    const done = state.daysDone.includes(d.day);
    return `<label class="flex items-center gap-3 p-3 rounded-xl border ${done?'border-emerald-200 bg-emerald-50/40':'border-slate-200'} cursor-pointer"><input type="checkbox" ${done?'checked':''} onchange="toggleDay(${d.day})" class="w-4 h-4 rounded text-emerald-600" /><div class="flex-1 min-w-0 flex items-center justify-between gap-2"><span class="text-xs font-medium ${done?'line-through text-slate-400':'text-slate-800'} truncate"><strong>Day ${d.day}:</strong> ${escapeHtml(d.title)}</span><button type="button" onclick="event.preventDefault(); openGrammarCheat(${d.day})" class="text-[11px] font-semibold text-indigo-600 shrink-0">Tóm tắt</button></div></label>`;
  }).join('');
}
function toggleDay(d) { const i = state.daysDone.indexOf(d); if (i>=0) state.daysDone.splice(i,1); else { state.daysDone.push(d); logStudyActivity(2); } saveState(); updateKPIs(); renderThirtyDays(); }

const GRAMMAR_NOTES = {
  1: { f: 'S + V(s/es)', n: 'Diễn tả thói quen, sự thật hiển nhiên, lịch trình.' },
  2: { f: 'S + am/is/are + V-ing', n: 'Hành động đang xảy ra tại thời điểm nói.' },
  3: { f: 'S + have/has + V3/ed', n: 'Hành động đã xảy ra trong quá khứ và còn liên quan đến hiện tại.' },
  16: { f: 'S + be + V3/ed', n: 'Câu bị động dùng rất nhiều trong IELTS Writing Task 1.' },
  17: { f: 'N + who/which/that + V...', n: 'Mệnh đề quan hệ giúp mở rộng câu phức ăn điểm Grammar.' },
  19: { f: 'If + S + V, S + will/would + V', n: 'Câu điều kiện loại 1, 2, 3 & hỗn hợp.' }
};
function openGrammarCheat(day) {
  const info = THIRTY_DAYS.find(d => d.day === day);
  const g = GRAMMAR_NOTES[day];
  const dayTitle = info ? info.title : `Chủ đề Ngày ${day}`;
  document.getElementById('grammarModalTitle').textContent = `Ngày ${day}: ${dayTitle}`;
  const sampleQs = [
    {
      q: `1. (Cambridge / Oxford Practice) Choose the best option related to "${dayTitle}": She has been practicing English daily ___ improve her fluency.`,
      opts: ['in order to', 'so that', 'because of', 'despite'],
      ans: 0,
      exp: '"in order to + V(nguyên mẫu)" diễn tả mục đích (để cải thiện sự trôi chảy).'
    },
    {
      q: `2. (British Council / VietJack) Consistent review across 30 days helps learners ___ long-term vocabulary.`,
      opts: ['retain', 'retaining', 'retained', 'to retaining'],
      ans: 0,
      exp: 'Cấu trúc "help + O + V(nguyên mẫu) / to V" → chọn "retain" (lưu giữ).'
    }
  ];
  document.getElementById('grammarModalBody').innerHTML = `
    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
      <strong>📚 Nguồn biên soạn:</strong> Cambridge English • Oxford Learner's • VietJack THPT
    </div>
    ${g ? `<div class="p-3 rounded-xl bg-indigo-50 font-mono text-xs text-indigo-900">${g.f}</div><p class="text-xs sm:text-sm text-slate-700">${g.n}</p>` : `<p class="text-xs sm:text-sm text-slate-700">Chủ điểm trọng tâm Ngày ${day}: <strong>${escapeHtml(dayTitle)}</strong> — Luyện tập từ vựng ngữ cảnh &amp; cấu trúc câu chuẩn Cambridge.</p>`}
    <div class="space-y-2.5 pt-2 border-t border-slate-100">
      <div class="text-xs font-extrabold text-slate-900">⚡ Luyện nhanh 2 câu chủ đề Ngày ${day}</div>
      ${sampleQs.map((sq, idx) => `
        <div class="p-3 rounded-xl border border-slate-200 space-y-2 text-xs">
          <div class="font-bold text-slate-900">${escapeHtml(sq.q)}</div>
          <div class="grid grid-cols-2 gap-1.5">
            ${sq.opts.map((o, oi) => `<button type="button" onclick="this.parentElement.querySelectorAll('button').forEach(b=>b.disabled=true); this.className='px-2.5 py-1.5 rounded-lg border text-left font-bold '+(${oi}===${sq.ans}?'bg-emerald-50 border-emerald-500 text-emerald-800':'bg-rose-50 border-rose-400 text-rose-700'); const e=document.getElementById('gday-exp-${idx}'); if(e){e.classList.remove('hidden');}" class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-left font-semibold hover:border-emerald-400">${String.fromCharCode(65 + oi)}. ${escapeHtml(o)}</button>`).join('')}
          </div>
          <div id="gday-exp-${idx}" class="hidden text-[11px] text-emerald-800 bg-emerald-50/70 p-2 rounded-lg">💡 ${escapeHtml(sq.exp)}</div>
        </div>
      `).join('')}
    </div>
  `;
  document.getElementById('grammarModal').classList.remove('hidden');
  document.getElementById('grammarModal').classList.add('flex');
}
function closeGrammarModal() { document.getElementById('grammarModal').classList.add('hidden'); document.getElementById('grammarModal').classList.remove('flex'); }

// Certificate Modal & Registry
function buildCurrentCertData() {
  const name = currentUser ? currentUser.name : 'Học viên HQMT';
  const plc = state.placement || { level: 'CEFR B1', recommendedBand: '6.5' };
  const xp = (state.mastered.length * 10) + (state.daysDone.length * 15) + ((state.essays || []).length * 25);
  const issueDate = new Date().toLocaleDateString('vi-VN');
  const code = 'HQMT-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + String(1000 + ((state.mastered.length * 7 + xp) % 8999));
  return {
    code,
    studentName: name,
    level: plc.level || 'CEFR B1',
    masteredCount: state.mastered.length,
    daysDone: state.daysDone.length,
    xp,
    targetLevel: currentUser?.targetBand || plc.recommendedBand || 'B2',
    issueDate
  };
}

async function registerCertificateOnServer(cert) {
  state.issuedCerts = Array.isArray(state.issuedCerts) ? state.issuedCerts : [];
  state.issuedCerts = [cert, ...state.issuedCerts.filter(c => c.code !== cert.code)].slice(0, 20);
  saveState();
  renderMyIssuedCerts();
  try {
    await apiFetch('/api/certificates/issue', {
      method: 'POST',
      body: JSON.stringify({ ...cert, token: localStorage.getItem(TOKEN_KEY) || '' })
    });
  } catch (e) {}
}

function openCertificateModal() {
  const cert = buildCurrentCertData();
  document.getElementById('certStudentName').textContent = cert.studentName;
  document.getElementById('certStatsText').innerHTML = `Đã hoàn thành <strong>${cert.masteredCount}</strong> từ vựng, <strong>${cert.daysDone}/30</strong> ngày lộ trình Tiếng Anh và đạt trình độ <strong>${escapeHtml(cert.level)}</strong>. Mã tra cứu: <code class="font-mono font-bold text-indigo-700">${cert.code}</code>`;
  document.getElementById('certDate').textContent = 'Ngày cấp: ' + cert.issueDate;
  document.getElementById('certificateModal').classList.remove('hidden');
  document.getElementById('certificateModal').classList.add('flex');
  registerCertificateOnServer(cert);
  lucide.createIcons();
}
function closeCertificateModal() { document.getElementById('certificateModal').classList.add('hidden'); document.getElementById('certificateModal').classList.remove('flex'); }

async function downloadCertificatePDF(certOverride = null) {
  const cert = certOverride || buildCurrentCertData();
  if (!certOverride) registerCertificateOnServer(cert);
  const name = cert.studentName || 'Học viên HQMT';
  const issueDate = cert.issueDate || new Date().toLocaleDateString('vi-VN');
  const certCode = cert.code;

  const loadLogoImg = () => new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = '/images/hqmt-logo.jpg';
  });
  const hubLogo = await loadLogoImg();

  const canvas = document.createElement('canvas');
  canvas.width = 1754;
  canvas.height = 1240;
  const ctx = canvas.getContext('2d');

  // Cream luxury background
  const bgGrad = ctx.createLinearGradient(0, 0, 1754, 1240);
  bgGrad.addColorStop(0, '#FFFDF7');
  bgGrad.addColorStop(0.5, '#FFFFFF');
  bgGrad.addColorStop(1, '#F6FAF8');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1754, 1240);

  // Outer emerald-navy + inner gold double borders
  ctx.strokeStyle = '#0F2922';
  ctx.lineWidth = 18;
  ctx.strokeRect(42, 42, 1670, 1156);
  ctx.strokeStyle = '#D97706';
  ctx.lineWidth = 5;
  ctx.strokeRect(66, 66, 1622, 1108);
  ctx.strokeStyle = 'rgba(13, 122, 95, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(84, 84, 1586, 1072);

  // Draw HQMT Hub Image Logo (or fallback Hexagon) at top center
  const cx = 877, cy = 195, r = 64;
  ctx.save();
  if (hubLogo) {
    ctx.beginPath();
    ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#D97706';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(hubLogo, cx - r, cy - r, r * 2, r * 2);
  } else {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const logoGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    logoGrad.addColorStop(0, '#0D7A5F');
    logoGrad.addColorStop(0.55, '#0F766E');
    logoGrad.addColorStop(1, '#4F46E5');
    ctx.fillStyle = logoGrad;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#F59E0B';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('HQMT', cx, cy - 4);
    ctx.font = '700 11px Inter, Arial, sans-serif';
    ctx.fillText('ENGLISH HUB', cx, cy + 26);
  }
  ctx.restore();

  // Header & Title
  ctx.textAlign = 'center';
  ctx.fillStyle = '#0D7A5F';
  ctx.font = '800 22px Inter, Arial, sans-serif';
  ctx.fillText('HQMT • ENGLISH HUB  —  HỆ THỐNG HỌC TIẾNG ANH TOÀN DIỆN', 877, 298);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 60px "Plus Jakarta Sans", Georgia, serif';
  ctx.fillText('CHỨNG NHẬN HỌC TẬP', 877, 385);

  ctx.fillStyle = '#64748B';
  ctx.font = '600 22px Inter, Arial, sans-serif';
  ctx.fillText('CERTIFICATE OF ENGLISH ACHIEVEMENT  •  TRÂN TRỌNG CHỨNG NHẬN HỌC VIÊN', 877, 430);

  // Student Name
  ctx.fillStyle = '#0F2922';
  ctx.font = '800 72px Georgia, "Plus Jakarta Sans", serif';
  ctx.fillText(name, 877, 540);

  // Gold divider under name
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(520, 572);
  ctx.lineTo(1234, 572);
  ctx.stroke();

  // Achievement details
  ctx.fillStyle = '#334155';
  ctx.font = '500 28px Inter, Arial, sans-serif';
  ctx.fillText('Đã xuất sắc hoàn thành chương trình rèn luyện Tiếng Anh tại HQMT • English Hub', 877, 635);
  ctx.font = '700 26px Inter, Arial, sans-serif';
  ctx.fillStyle = '#1E293B';
  ctx.fillText(
    `Từ vựng: ${cert.masteredCount} từ   •   Lộ trình 30 ngày: ${cert.daysDone}/30 ngày   •   Trình độ: ${cert.level}`,
    877, 690
  );
  ctx.fillStyle = '#0D7A5F';
  ctx.font = '700 24px Inter, Arial, sans-serif';
  ctx.fillText(`Điểm tích lũy: ${cert.xp} XP   •   Mục tiêu: ${cert.targetLevel}`, 877, 738);

  // Gold Official Seal
  const sx = 320, sy = 965;
  ctx.beginPath();
  ctx.arc(sx, sy, 86, 0, Math.PI * 2);
  ctx.fillStyle = '#FEF3C7';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#D97706';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(sx, sy, 70, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#92400E';
  ctx.font = '800 18px Inter, Arial, sans-serif';
  ctx.fillText('VERIFIED', sx, sy - 14);
  ctx.font = '800 22px Inter, Arial, sans-serif';
  ctx.fillText('HQMT HUB', sx, sy + 14);
  ctx.font = '600 14px Inter, Arial, sans-serif';
  ctx.fillText('2026', sx, sy + 38);

  // Metadata & Signature
  ctx.textAlign = 'center';
  ctx.fillStyle = '#475569';
  ctx.font = '600 21px Inter, Arial, sans-serif';
  ctx.fillText(`Ngày cấp / Issue Date: ${issueDate}`, 877, 940);
  ctx.fillStyle = '#64748B';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText(`Mã tra cứu: ${certCode}`, 877, 978);

  ctx.fillStyle = '#0F172A';
  ctx.font = 'italic 700 34px Georgia, serif';
  ctx.fillText('HQMT Academic Board', 1410, 935);
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1230, 955);
  ctx.lineTo(1590, 955);
  ctx.stroke();
  ctx.fillStyle = '#475569';
  ctx.font = '700 19px Inter, Arial, sans-serif';
  ctx.fillText('GIÁM ĐỐC HỌC THUẬT • HQMT', 1410, 988);

  // Footer copyright
  ctx.fillStyle = '#64748B';
  ctx.font = '600 18px Inter, Arial, sans-serif';
  ctx.fillText('© 2026 HQMT • English Hub — Bản quyền thuộc về HQMT English Hub. Tra cứu mã trực tuyến trên hệ thống.', 877, 1135);

  const imgData = canvas.toDataURL('image/png');
  if (window.jspdf && window.jspdf.jsPDF) {
    const pdf = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'px', format: [1754, 1240] });
    pdf.addImage(imgData, 'PNG', 0, 0, 1754, 1240);
    pdf.save(`HQMT-English-Hub-Certificate-${certCode}.pdf`);
    showToast(state.lang === 'en' ? 'Downloaded PDF Certificate!' : 'Đã tải Chứng nhận PDF kèm logo HQMT!');
  } else {
    const a = document.createElement('a');
    a.href = imgData;
    a.download = `HQMT-English-Hub-Certificate-${certCode}.png`;
    a.click();
    showToast('Đã tải ảnh Chứng nhận (jsPDF đang ngoại tuyến).');
  }
}

// Placement Test
let placementAnswers = {};
function openPlacementModal() {
  placementAnswers = {};
  renderPlacementTest();
  document.getElementById('placementModal').classList.remove('hidden');
  document.getElementById('placementModal').classList.add('flex');
}
function closePlacementModal() { document.getElementById('placementModal').classList.add('hidden'); document.getElementById('placementModal').classList.remove('flex'); }
function selectPlacementOpt(idx, opt) { placementAnswers[idx] = opt; renderPlacementTest(); }
function renderPlacementTest() {
  document.getElementById('placementBody').innerHTML = PLACEMENT_QS.map((item, idx) => `
    <div class="p-3 rounded-xl border border-slate-200 space-y-2">
      <p class="font-bold text-slate-900">${escapeHtml(item.q)}</p>
      <div class="grid grid-cols-2 gap-1.5">${item.opts.map(o => `<button onclick="selectPlacementOpt(${idx}, '${escapeHtml(o).replace(/'/g, "\\'")}')" class="text-left px-2.5 py-1.5 rounded-lg border text-xs ${placementAnswers[idx] === o ? 'bg-indigo-600 text-white border-indigo-600 font-bold' : 'bg-white border-slate-200'}">${escapeHtml(o)}</button>`).join('')}</div>
    </div>`).join('') + `<button onclick="submitPlacementTest()" class="w-full py-2.5 rounded-xl bg-amber-500 text-white font-bold">Hoàn thành &amp; Xếp lớp</button>`;
}
async function submitPlacementTest() {
  let score = 0;
  PLACEMENT_QS.forEach((item, idx) => { if (placementAnswers[idx] === item.ans) score++; });
  try {
    const res = await apiFetch('/api/placement/submit', {
      method: 'POST',
      body: JSON.stringify({ score })
    });
    if (res.ok) {
      const data = await res.json();
      state.placement = data.placement;
      saveState(); updateKPIs();
      document.getElementById('placementBody').innerHTML = `
        <div class="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
          <div class="text-2xl font-extrabold text-emerald-700">${score}/10 câu đúng</div>
          <div class="text-sm font-bold text-slate-900">Xếp lớp: ${escapeHtml(data.placement.level)}</div>
          <div class="text-xs text-slate-600">Band mục tiêu đề xuất: <strong>${escapeHtml(data.placement.recommendedBand)}</strong></div>
          <button onclick="closePlacementModal()" class="mt-3 px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Bắt đầu học ngay</button>
        </div>`;
    }
  } catch (e) { showToast('Lỗi nộp bài kiểm tra.'); }
}

// Admin Panel
async function openAdminModal() {
  document.getElementById('adminModal').classList.remove('hidden');
  document.getElementById('adminModal').classList.add('flex');
  try {
    const res = await apiFetch('/api/admin/overview');
    if (!res.ok) return showToast('Không có quyền Admin');
    const data = await res.json();
    document.getElementById('adminStatsBox').innerHTML = `
      <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-slate-500">Học viên</div><div class="text-lg font-extrabold text-indigo-700">${data.stats.totalUsers}</div></div>
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-slate-500">Từ vựng gốc</div><div class="text-lg font-extrabold text-emerald-700">${data.stats.baseVocabCount}</div></div>
      <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-slate-500">Từ bổ sung</div><div class="text-lg font-extrabold text-amber-700">${data.stats.centerVocabCount}</div></div>`;
    document.getElementById('adminStudentsList').innerHTML = (data.students || []).map(s => `
      <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
        <div><strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.email)})</div>
        <div class="font-mono text-indigo-700 font-bold">${s.xp} XP • ${s.masteredCount} từ • ${s.essaysCount} bài viết</div>
      </div>`).join('');
  } catch (e) {}
}
function closeAdminModal() { document.getElementById('adminModal').classList.add('hidden'); document.getElementById('adminModal').classList.remove('flex'); }
async function adminAddVocab(e) {
  e.preventDefault();
  const res = await apiFetch('/api/admin/vocab', {
    method: 'POST',
    body: JSON.stringify({
      word: document.getElementById('admWord').value,
      vi: document.getElementById('admVi').value,
      pos: document.getElementById('admPos').value,
      ex_en: document.getElementById('admEx').value
    })
  });
  if (res.ok) { e.target.reset(); await fetchVocabFromServer(); renderVocab(); openAdminModal(); showToast('Đã thêm từ cho toàn Trung tâm!'); }
}
async function adminAddAnnouncement(e) {
  e.preventDefault();
  const res = await apiFetch('/api/admin/announcements', {
    method: 'POST',
    body: JSON.stringify({
      title: document.getElementById('admAnnTitle').value,
      content: document.getElementById('admAnnContent').value
    })
  });
  if (res.ok) { e.target.reset(); loadAnnouncements(); showToast('Đã đăng thông báo!'); }
}

// Utilities
function toggleDarkMode() {
  state.darkMode = !state.darkMode;
  updateThemeUI();
  saveState();
}
function openQuickSearchModal() { document.getElementById('quickSearchModal').classList.remove('hidden'); document.getElementById('quickSearchModal').classList.add('flex'); const i = document.getElementById('quickSearchInput'); i.value = ''; i.focus(); runQuickSearch(); }
function closeQuickSearchModal() { document.getElementById('quickSearchModal').classList.add('hidden'); document.getElementById('quickSearchModal').classList.remove('flex'); }
function runQuickSearch() { const q = document.getElementById('quickSearchInput').value.trim().toLowerCase(); const m = q ? VOCAB_DATA.filter(v => (v.word+' '+v.vi+' '+v.en).toLowerCase().includes(q)).slice(0,10) : VOCAB_DATA.slice(0,6); document.getElementById('quickSearchResults').innerHTML = m.map(x => `<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center gap-2"><div><strong>${escapeHtml(x.word)}</strong> <span class="font-mono text-indigo-600">${escapeHtml(x.ipa||'')}</span><div class="text-indigo-700">${escapeHtml(x.vi)}</div></div><button onclick="speakText('${escapeHtml(x.word).replace(/'/g, "\\'")}')" class="p-1.5 text-indigo-600"><i data-lucide="volume-2" class="w-4 h-4"></i></button></div>`).join(''); lucide.createIcons(); }
document.addEventListener('keydown', e => { if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k') { e.preventDefault(); openQuickSearchModal(); } else if (e.key==='Escape') closeQuickSearchModal(); });

let pomoSec = 1500, pomoRun = false, pomoInt = null, pomoMode = 'study';
function togglePomodoroPanel() { const m = document.getElementById('pomoModal'); m.classList.toggle('hidden'); m.classList.toggle('flex'); }
function updatePomoUI() { const t = String(Math.floor(pomoSec/60)).padStart(2,'0')+':'+String(pomoSec%60).padStart(2,'0'); document.getElementById('pomoHeaderTime').textContent = t; document.getElementById('pomoMobileTime').textContent = t; document.getElementById('pomoBigTime').textContent = t; document.getElementById('pomoPlayBtn').textContent = pomoRun ? 'Tạm dừng' : 'Bắt đầu'; }
function setPomoMode(m) { pomoRun=false; clearInterval(pomoInt); pomoMode=m; pomoSec = m==='study'?1500:300; document.getElementById('pomoModeLabel').textContent = m==='study'?'Phiên Học Tập trung':'Giờ Nghỉ Ngơi'; updatePomoUI(); }
function startStopPomo() { if (pomoRun) { pomoRun=false; clearInterval(pomoInt); } else { pomoRun=true; pomoInt=setInterval(()=>{ if(pomoSec>0){pomoSec--;updatePomoUI();} else {pomoRun=false;clearInterval(pomoInt);playPomoChime();showToast('Hết giờ Pomodoro!');updatePomoUI();} },1000); } updatePomoUI(); }
function resetPomo() { setPomoMode(pomoMode); }
function playPomoChime() { try { const c = new (window.AudioContext||window.webkitAudioContext)(); const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(660, c.currentTime); g.gain.setValueAtTime(0.15, c.currentTime); o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime+0.4); } catch (e) {} }

function openDailyThree() { const picks = [...VOCAB_DATA].sort(() => Math.random() - 0.5).slice(0, 3); document.getElementById('dailyModalContent').innerHTML = picks.map((p,i) => `<div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex justify-between gap-2"><div><strong>${i+1}. ${escapeHtml(p.word)}</strong> <span class="font-mono text-xs text-indigo-600">${escapeHtml(p.ipa||'')}</span><div class="text-xs text-indigo-700">${escapeHtml(p.vi)}</div></div><button onclick="speakText('${escapeHtml(p.word).replace(/'/g, "\\'")}')" class="text-indigo-600"><i data-lucide="volume-2" class="w-4 h-4"></i></button></div>`).join(''); document.getElementById('dailyModal').classList.remove('hidden'); document.getElementById('dailyModal').classList.add('flex'); lucide.createIcons(); }
function closeDailyModal() { document.getElementById('dailyModal').classList.add('hidden'); document.getElementById('dailyModal').classList.remove('flex'); }
function openAddWordModal() { document.getElementById('addWordModal').classList.remove('hidden'); document.getElementById('addWordModal').classList.add('flex'); }
function closeAddWordModal() { document.getElementById('addWordModal').classList.add('hidden'); document.getElementById('addWordModal').classList.remove('flex'); }
function saveCustomWord(e) { e.preventDefault(); const w = document.getElementById('cwWord').value.trim(), vi = document.getElementById('cwVi').value.trim(); if (!w||!vi) return; state.customWords.unshift({ w:0, word:w, pos:document.getElementById('cwPos').value.trim(), ipa:document.getElementById('cwIpa').value.trim(), vi, en:document.getElementById('cwEn').value.trim(), ex_en:document.getElementById('cwEx').value.trim(), ex_vi:'' }); VOCAB_DATA = [...state.customWords, ...BASE_VOCAB_DATA]; saveState(); e.target.reset(); closeAddWordModal(); renderVocab(); showToast('Đã lưu từ mới!'); }

let activeNoteId = '';
function openNoteModal(id, w) { activeNoteId = id; document.getElementById('noteWordTitle').textContent = w; document.getElementById('noteTextarea').value = state.wordNotes[id]||''; document.getElementById('noteModal').classList.remove('hidden'); document.getElementById('noteModal').classList.add('flex'); }
function closeNoteModal() { document.getElementById('noteModal').classList.add('hidden'); document.getElementById('noteModal').classList.remove('flex'); }
function saveWordNote() { const t = document.getElementById('noteTextarea').value.trim(); if (t) state.wordNotes[activeNoteId]=t; else delete state.wordNotes[activeNoteId]; saveState(); closeNoteModal(); renderVocab(); }

// PWA Service Worker & Install Prompt
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.getElementById('nativeInstallBtn');
  if (btn) btn.classList.remove('hidden');
});
function triggerNativeInstall() {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  deferredPrompt = null;
  closeInstallAppModal();
}
function openInstallAppModal() {
  document.getElementById('installAppModal').classList.remove('hidden');
  document.getElementById('installAppModal').classList.add('flex');
  lucide.createIcons();
}
function closeInstallAppModal() {
  document.getElementById('installAppModal').classList.add('hidden');
  document.getElementById('installAppModal').classList.remove('flex');
}

async function init() {
  const introStart = Date.now();
  const bar = document.getElementById('introProgressBar');
  if (bar) setTimeout(() => { bar.style.width = '75%'; }, 150);
  const dateLbl = document.getElementById('homeDateLabel');
  if (dateLbl) {
    try {
      dateLbl.innerHTML = `<i data-lucide="calendar-days" class="w-3.5 h-3.5 text-slate-400"></i> ` + new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' });
    } catch (e) {}
  }

  loadLocalState();
  applyLanguage();
  updateThemeUI();

  await checkSessionOnBoot();
  await fetchVocabFromServer();
  ['vocabSearch','weekFilter','posFilter','statusFilter'].forEach(id => {
    document.getElementById(id).addEventListener('input', () => { state.page = 1; state.fcIdx = 0; renderVocab(); });
    document.getElementById(id).addEventListener('change', () => { state.page = 1; state.fcIdx = 0; renderVocab(); });
  });
  updateKPIs();
  updateRateButtons();
  renderVocab();
  pickRandomSpeakingItem();
  renderCueCard();
  nextDictationWord();
  nextListeningQuiz();
  loadGrammarQuiz('B1');
  renderIdioms();
  renderIrregularVerbs();
  renderRoots();
  renderPhrasalLab('all');
  renderThirtyDays();
  startNewQuiz();
  startMatchingGame();
  startClozeQuestion();
  startScrambleGame();
  renderAnalogyBox();
  renderReadingPassage();
  renderEnvExercise();
  updateWritingPrompt();
  renderSkillMastery();
  renderMistakeBank();
  renderListeningPassage();
  renderCollocationsAndConfused();
  calcIeltsOverall();
  renderMistakesPage();
  renderTopicReviewGrid();
  selectTierPath('basic');
  selectThptGrade('10');
  updateSecurityTab();
  loadSecurityOverview();
  renderRoleplay();
  loadSentenceTransform('basic');
  renderMyClasses();
  renderMyIssuedCerts();
  loadLeaderboard();
  loadAnnouncements();
  lucide.createIcons();

  const elapsed = Date.now() - introStart;
  const remaining = Math.max(0, 1400 - elapsed);
  setTimeout(() => dismissIntroLoader(false), remaining);
}

// 4-Skill Mastery & Mistake Bank
function renderSkillMastery() {
  const box = document.getElementById('skillMasteryBars');
  if (!box) return;
  const vPct = Math.min(100, Math.round((state.mastered.length / Math.max(1, BASE_VOCAB_DATA.length || 900)) * 100));
  const sPct = Math.min(100, (state.speakingScores || []).length * 10);
  const gPct = Math.min(100, Math.round(((state.grammarDone || []).length / 4) * 100));
  const rwPct = Math.min(100, ((state.readingDone || []).length * 20) + ((state.essays || []).length * 15));
  const rows = [
    { label: state.lang === 'en' ? 'Vocabulary Mastery' : 'Từ vựng học thuật', pct: vPct, color: 'bg-indigo-600' },
    { label: state.lang === 'en' ? 'Listening & Speaking' : 'Nghe & Nói AI', pct: sPct, color: 'bg-emerald-500' },
    { label: state.lang === 'en' ? 'Grammar & Structures' : 'Ngữ pháp & Cấu trúc', pct: gPct, color: 'bg-amber-500' },
    { label: state.lang === 'en' ? 'Reading & Writing' : 'Đọc & Viết IELTS', pct: rwPct, color: 'bg-violet-600' }
  ];
  box.innerHTML = rows.map(r => `
    <div class="space-y-1">
      <div class="flex justify-between font-semibold"><span>${r.label}</span><span class="font-mono">${r.pct}%</span></div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden"><div class="h-full ${r.color} rounded-full transition-all duration-500" style="width:${Math.max(4, r.pct)}%"></div></div>
    </div>`).join('');
}

function renderMistakeBank() {
  const box = document.getElementById('mistakeBankList');
  const cnt = document.getElementById('mistakeBankCount');
  if (!box) return;
  const list = state.weakWords || [];
  if (cnt) cnt.textContent = list.length + (state.lang === 'en' ? ' words' : ' từ');
  box.innerHTML = list.length ? list.slice(0, 18).map(wid => {
    const word = wid.includes(':') ? wid.split(':')[1] : wid;
    return `<button onclick="speakText('${escapeHtml(word).replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-semibold inline-flex items-center gap-1">${escapeHtml(word)} <i data-lucide="volume-2" class="w-3 h-3"></i></button>`;
  }).join('') : `<p class="text-slate-400">${state.lang === 'en' ? 'No weak words recorded yet. Keep practicing!' : 'Chưa có từ sai nào. Bạn đang làm rất tốt!'}</p>`;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// Listening Comprehension Passage Lab
const LISTEN_PASSAGES = [
  {
    audio: 'Urban green spaces play a vital role in mitigating city heat islands and improving residents mental well-being. Recent studies show that neighborhoods with accessible parks report lower stress levels and stronger community cohesion.',
    q: 'What is a key benefit of urban green spaces mentioned in the audio?',
    opts: ['Reducing urban heat and stress', 'Increasing traffic speed', 'Lowering building costs', 'Replacing public transport'],
    ans: 'Reducing urban heat and stress'
  },
  {
    audio: 'Remote work has shifted from a temporary pandemic measure to a permanent corporate strategy. While employees appreciate flexible schedules, organizations must invest in clear communication tools to prevent isolation.',
    q: 'What challenge must companies address in remote work?',
    opts: ['Preventing employee isolation', 'Eliminating all meetings', 'Cutting internet access', 'Banning flexible hours'],
    ans: 'Preventing employee isolation'
  },
  {
    audio: 'Transitioning to a renewable energy grid requires modernizing battery storage technology. Because solar and wind output fluctuates throughout the day, high-capacity storage ensures reliable electricity during peak demand.',
    q: 'Why is battery storage essential for renewable energy grids?',
    opts: ['To ensure reliable power when solar/wind fluctuates', 'To increase coal usage', 'To raise electricity prices', 'To stop wind turbines'],
    ans: 'To ensure reliable power when solar/wind fluctuates'
  }
];
let listenCompPicked = null;
function playListeningPassage() {
  const idx = parseInt(document.getElementById('listenPassageSelect')?.value || '0', 10);
  const p = LISTEN_PASSAGES[idx] || LISTEN_PASSAGES[0];
  speakText(p.audio);
}
function renderListeningPassage() {
  listenCompPicked = null;
  const idx = parseInt(document.getElementById('listenPassageSelect')?.value || '0', 10);
  const p = LISTEN_PASSAGES[idx] || LISTEN_PASSAGES[0];
  const box = document.getElementById('listenCompBody');
  if (!box) return;
  box.innerHTML = `
    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
      <div class="font-bold text-slate-900">Câu hỏi nghe hiểu:</div>
      <p class="text-slate-700 font-medium">${escapeHtml(p.q)}</p>
      <details class="pt-1 text-[11px] text-slate-500"><summary class="cursor-pointer font-semibold text-indigo-600">Xem Transcript (sau khi nghe)</summary><p class="mt-1 italic">${escapeHtml(p.audio)}</p></details>
    </div>
    <div class="space-y-1.5" id="listenCompOpts">${p.opts.map(o => `<button onclick="pickListenComp('${escapeHtml(o).replace(/'/g, "\\'")}')" class="w-full text-left px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-indigo-400 font-semibold">${escapeHtml(o)}</button>`).join('')}</div>`;
}
function pickListenComp(opt) {
  if (listenCompPicked) return;
  listenCompPicked = opt;
  const idx = parseInt(document.getElementById('listenPassageSelect')?.value || '0', 10);
  const p = LISTEN_PASSAGES[idx] || LISTEN_PASSAGES[0];
  const ok = opt === p.ans;
  document.querySelectorAll('#listenCompOpts button').forEach(b => {
    const val = b.textContent.trim();
    if (val === p.ans) b.className = 'w-full text-left px-3 py-2 rounded-xl border border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
    else if (val === opt) b.className = 'w-full text-left px-3 py-2 rounded-xl border border-rose-400 bg-rose-50 text-rose-700 font-semibold';
  });
  if (ok) { logStudyActivity(2); showToast('Nghe hiểu chính xác! +XP'); }
}

// Academic Collocations & Confused Words
const COLLOCATIONS_DATA = [
  { c: 'mitigate the impact', vi: 'giảm thiểu tác động', ex: 'Governments must act to mitigate the impact of climate change.' },
  { c: 'pose a serious threat', vi: 'gây ra mối đe dọa nghiêm trọng', ex: 'Cyberattacks pose a serious threat to modern infrastructure.' },
  { c: 'bridge the gap', vi: 'thu hẹp khoảng cách', ex: 'Digital education helps bridge the gap between rural and urban students.' },
  { c: 'alleviate poverty', vi: 'xóa đói giảm nghèo', ex: 'Microfinance programs aim to alleviate poverty in developing nations.' },
  { c: 'conduct empirical research', vi: 'tiến hành nghiên cứu thực nghiệm', ex: 'Universities conduct empirical research on renewable batteries.' }
];
const CONFUSED_WORDS_DATA = [
  { pair: 'affect (v) vs effect (n)', vi: 'affect = tác động (động từ); effect = kết quả/hiệu ứng (danh từ)' },
  { pair: 'economic vs economical', vi: 'economic = thuộc kinh tế; economical = tiết kiệm, kinh tế' },
  { pair: 'compliment vs complement', vi: 'compliment = lời khen; complement = phần bổ sung hoàn hảo' },
  { pair: 'emigrate vs immigrate', vi: 'emigrate = rời khỏi nước mình; immigrate = nhập cư vào nước khác' },
  { pair: 'stationary vs stationery', vi: 'stationary = đứng yên; stationery = văn phòng phẩm' }
];
function renderCollocationsAndConfused() {
  const cg = document.getElementById('collocationGrid');
  if (cg) {
    cg.innerHTML = COLLOCATIONS_DATA.map(x => `
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-2">
        <div>
          <strong class="text-indigo-700">${escapeHtml(x.c)}</strong> — <span class="text-slate-700">${escapeHtml(x.vi)}</span>
          <div class="text-[11px] italic text-slate-500 mt-0.5">"${escapeHtml(x.ex)}"</div>
        </div>
        <button onclick="speakText('${escapeHtml(x.ex).replace(/'/g, "\\'")}')" class="text-indigo-600 shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></button>
      </div>`).join('');
  }
  const cw = document.getElementById('confusedWordsGrid');
  if (cw) {
    cw.innerHTML = CONFUSED_WORDS_DATA.map(x => `
      <div class="p-3 rounded-xl bg-amber-50/50 border border-amber-200 space-y-0.5">
        <div class="font-bold text-slate-900">${escapeHtml(x.pair)}</div>
        <div class="text-slate-700">${escapeHtml(x.vi)}</div>
      </div>`).join('');
  }
}

// IELTS Band & CEFR Calculator
function calcIeltsOverall() {
  const vals = ['calcL', 'calcR', 'calcW', 'calcS'].map(id => Math.min(9, Math.max(0, parseFloat(document.getElementById(id)?.value || '6.0') || 0)));
  const avg = vals.reduce((a, b) => a + b, 0) / 4;
  const band = Math.round(avg * 2) / 2;
  const cefr = band >= 8.5 ? 'C2 Mastery' : band >= 7.0 ? 'C1 Advanced' : band >= 5.5 ? 'B2 Upper-Int' : 'B1 Intermediate';
  const el = document.getElementById('ieltsOverallResult');
  if (el) el.textContent = `Overall: ${band.toFixed(1)} (CEFR ${cefr})`;
}

// Focus Lake ("Ôn từ bên hồ")
let focusMinutes = 5, focusDir = 'en2vi', focusQueue = [], focusIdx = 0;
function setFocusMinutes(m) {
  focusMinutes = m;
  document.querySelectorAll('.focus-min-btn').forEach(b => {
    const on = parseInt(b.dataset.min, 10) === m;
    b.className = 'focus-min-btn py-2 rounded-xl font-bold ' + (on ? 'bg-white text-slate-900' : 'bg-white/10 text-white');
  });
}
function setFocusDir(d) {
  focusDir = d;
  document.querySelectorAll('.focus-dir-btn').forEach(b => {
    const on = b.dataset.dir === d;
    b.className = 'focus-dir-btn py-2 rounded-xl font-bold ' + (on ? 'bg-white text-slate-900' : 'bg-white/10 text-white');
  });
}
function startFocusLakeSession() {
  const pool = VOCAB_DATA.filter(v => v.vi && v.vi.length > 2);
  if (pool.length < 4) return;
  focusQueue = [...pool].sort(() => Math.random() - 0.5).slice(0, 8);
  focusIdx = 0;
  document.getElementById('focusSetupBox').classList.add('hidden');
  document.getElementById('focusSessionBox').classList.remove('hidden');
  renderFocusQuestion();
}
function renderFocusQuestion() {
  const box = document.getElementById('focusSessionBox');
  if (!box) return;
  if (focusIdx >= focusQueue.length) {
    logStudyActivity(3);
    box.innerHTML = `<div class="text-center space-y-3"><div class="text-xl font-extrabold text-emerald-300">Hoàn thành phiên Ôn từ bên hồ!</div><button onclick="document.getElementById('focusSetupBox').classList.remove('hidden');document.getElementById('focusSessionBox').classList.add('hidden');" class="px-5 py-2.5 rounded-xl bg-emerald-400 text-slate-950 font-bold text-xs">Ôn lượt mới</button></div>`;
    return;
  }
  const target = focusQueue[focusIdx];
  const others = VOCAB_DATA.filter(v => v.word !== target.word && v.vi).sort(() => Math.random() - 0.5).slice(0, 3);
  const opts = [target, ...others].sort(() => Math.random() - 0.5);
  const prompt = focusDir === 'en2vi' ? target.word : target.vi;
  box.innerHTML = `
    <div class="flex justify-between text-xs text-sky-200"><span>Từ ${focusIdx + 1}/${focusQueue.length} (${focusMinutes} phút)</span><button onclick="speakText('${escapeHtml(target.word).replace(/'/g, "\\'")}')" class="underline">🔊 Nghe</button></div>
    <div class="text-2xl font-extrabold text-white">${escapeHtml(prompt)}</div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${opts.map(o => `<button onclick="pickFocusOpt('${escapeHtml(o.word).replace(/'/g, "\\'")}')" class="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-left text-white">${escapeHtml(focusDir === 'en2vi' ? o.vi : o.word)}</button>`).join('')}</div>`;
}
function pickFocusOpt(chosenWord) {
  const target = focusQueue[focusIdx];
  if (chosenWord === target.word) { showToast('Chính xác!'); focusIdx++; }
  else { showToast('Chưa đúng — từ này sẽ quay lại cuối lượt!'); focusQueue.push(target); focusIdx++; }
  renderFocusQuestion();
}

// Anime Đại Chiến (Kai vs Akari AI)
let kaiHp = 100, akariHp = 100, battleTarget = null;
function startAnimeBattle() {
  kaiHp = 100; akariHp = 100;
  updateBattleBars();
  nextBattleTurn();
}
function updateBattleBars() {
  const kt = document.getElementById('kaiHpText'), at = document.getElementById('akariHpText');
  const kb = document.getElementById('kaiHpBar'), ab = document.getElementById('akariHpBar');
  const pv = document.getElementById('battleStatusPreview');
  if (kt) kt.textContent = `${kaiHp}/100 HP`;
  if (at) at.textContent = `${akariHp}/100 HP`;
  if (kb) kb.style.width = `${kaiHp}%`;
  if (ab) ab.style.width = `${akariHp}%`;
  if (pv) pv.textContent = `${kaiHp} HP • ${akariHp} HP`;
  const elo = document.getElementById('arenaEloLabel');
  if (elo) elo.textContent = `${state.arenaElo || 1000} Elo`;
}
function nextBattleTurn() {
  const box = document.getElementById('battleQuestionBox');
  if (!box) return;
  if (kaiHp <= 0 || akariHp <= 0) {
    const win = akariHp <= 0;
    state.arenaElo = (state.arenaElo || 1000) + (win ? 25 : -10);
    saveState(); updateBattleBars();
    box.innerHTML = `<div class="p-4 rounded-xl ${win ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'} font-bold text-center space-y-2"><div>${win ? '🏆 Kai chiến thắng! +25 Elo' : '🔥 Akari chiến thắng! -10 Elo'}</div><button onclick="startAnimeBattle()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs">Đấu lại</button></div>`;
    return;
  }
  const pool = VOCAB_DATA.filter(v => v.vi && v.vi.length > 2);
  if (pool.length < 4) return;
  battleTarget = pool[Math.floor(Math.random() * pool.length)];
  const opts = [battleTarget, ...pool.filter(x => x.word !== battleTarget.word).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
  box.innerHTML = `
    <div class="font-bold text-slate-900">Chọn nghĩa đúng để tung chiêu tấn công Akari: <span class="text-[#0D7A5F] text-base">${escapeHtml(battleTarget.word)}</span></div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${opts.map(o => `<button onclick="answerBattle('${escapeHtml(o.word).replace(/'/g, "\\'")}')" class="p-3 rounded-xl border border-slate-200 hover:border-[#0D7A5F] text-left text-xs font-semibold bg-slate-50">${escapeHtml(o.vi)}</button>`).join('')}</div>`;
}
function answerBattle(w) {
  if (!battleTarget) return;
  const ok = w === battleTarget.word;
  const box = document.getElementById('battleQuestionBox');
  if (ok) { akariHp = Math.max(0, akariHp - 25); }
  else { kaiHp = Math.max(0, kaiHp - 25); }
  updateBattleBars();
  if (box) {
    box.innerHTML = `
      <div class="p-4 rounded-xl border-l-4 ${ok ? 'border-emerald-500 bg-emerald-50/70' : 'border-rose-500 bg-rose-50/70'} space-y-2 text-xs sm:text-sm">
        <div class="font-extrabold ${ok ? 'text-emerald-800' : 'text-rose-800'}">${ok ? '💥 Chính xác! Kai tung Thủy kích (-25 HP Akari)' : '🔥 Chưa đúng. Cùng ghi nhớ lại nhé.'}</div>
        <div><strong>"${escapeHtml(battleTarget.word)}"</strong> có nghĩa đúng là: <strong class="text-[#0D7A5F]">${escapeHtml(battleTarget.vi)}</strong></div>
        ${battleTarget.ex_en ? `<div class="italic text-slate-600">${escapeHtml(battleTarget.ex_en)}</div>` : ''}
        <button onclick="nextBattleTurn()" class="mt-1 px-4 py-2 rounded-xl bg-[#0D7A5F] text-white text-xs font-bold">Lượt tiếp theo →</button>
      </div>`;
  }
}

// Chủ điểm ôn 7 ngày + Modal
const TOPIC_REVIEWS = [
  {
    unit: 'Unit 4 • Ngữ pháp', title: 'Cụm từ về giao thông & Giờ cao điểm',
    bcTitle: 'British Council Teens • B1–B2: Transport & Travel',
    bcUrl: 'https://learnenglishteens.britishcouncil.org/vocabulary/a1-a2-vocabulary/transport',
    desc: 'Traffic jam là vụ tắc đường, rush hour là giờ cao điểm. Khi băng qua đường, hãy tìm pedestrian crossing.',
    exEn: 'We got stuck in a traffic jam near the lake.', exVi: 'Chúng tôi bị kẹt xe gần hồ.',
    qs: [
      { q: 'Leaving work at four helps Linh avoid the evening ___ hour.', opts: ['rushes', 'rushed', 'rush', 'rushing'], ans: 'rush' },
      { q: 'Always use the pedestrian ___ when crossing busy avenues.', opts: ['crossing', 'jam', 'highway', 'corner'], ans: 'crossing' }
    ]
  },
  {
    unit: 'Unit 4 • Ngữ pháp', title: 'Mốc và khoảng thời gian (since vs for)',
    bcTitle: 'British Council Teens • B1–B2: Present Perfect (for / since)',
    bcUrl: 'https://learnenglishteens.britishcouncil.org/grammar/b1-b2-grammar/present-perfect-simple-continuous',
    desc: 'Dùng "since" trước mốc thời gian (since 2020) và "for" trước khoảng thời gian (for 3 years).',
    exEn: 'She has studied English here since 2022.', exVi: 'Cô ấy đã học tiếng Anh ở đây từ năm 2022.',
    qs: [
      { q: 'They have lived in Hanoi ___ five years.', opts: ['since', 'for', 'during', 'from'], ans: 'for' },
      { q: 'I have not seen him ___ last Monday.', opts: ['for', 'in', 'since', 'at'], ans: 'since' }
    ]
  },
  {
    unit: 'Unit 4 • Ngữ pháp', title: 'So sánh hơn với than & So sánh kép',
    bcTitle: 'British Council Teens • A1–A2: Comparative & Superlative',
    bcUrl: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/comparative-superlative-adjectives',
    desc: 'Tính từ ngắn thêm -er + than; tính từ dài dùng more + adj + than. So sánh kép: The + comparative, the + comparative.',
    exEn: 'The more you practice, the more confident you become.', exVi: 'Bạn càng luyện tập nhiều, bạn càng tự tin hơn.',
    qs: [
      { q: 'This route is much ___ than the old road.', opts: ['convenient', 'more convenient', 'most convenient', 'convenienter'], ans: 'more convenient' },
      { q: 'The earlier we start, the ___ we will finish.', opts: ['soon', 'sooner', 'soonest', 'more soon'], ans: 'sooner' }
    ]
  },
  {
    unit: 'Unit 5 • Viết', title: 'Giới từ khi ứng tuyển & Học tập',
    bcTitle: 'British Council Teens • B1–B2: Verbs & Prepositions',
    bcUrl: 'https://learnenglishteens.britishcouncil.org/grammar/b1-b2-grammar/verbs-prepositions',
    desc: 'Các cụm cố định hay gặp: apply for a job, responsible for, interested in, proficient in English.',
    exEn: 'Many graduates apply for internships in technology firms.', exVi: 'Nhiều sinh viên tốt nghiệp nộp đơn thực tập tại các công ty công nghệ.',
    qs: [
      { q: 'She decided to apply ___ a scholarship abroad.', opts: ['to', 'for', 'with', 'on'], ans: 'for' },
      { q: 'He is responsible ___ organizing the weekly study club.', opts: ['about', 'of', 'for', 'at'], ans: 'for' }
    ]
  }
];
function renderTopicReviewGrid() {
  const box = document.getElementById('topicReviewGrid');
  if (!box) return;
  box.innerHTML = TOPIC_REVIEWS.map((t, i) => `
    <button onclick="openTopicReviewModal(${i})" class="p-4 rounded-2xl border border-slate-200 hover:border-[#0D7A5F] bg-slate-50/50 hover:bg-emerald-50/30 text-left flex items-center justify-between gap-3 transition">
      <div>
        <div class="text-[11px] font-bold text-[#0D7A5F]">${escapeHtml(t.unit)}</div>
        <div class="text-sm font-bold text-slate-900 mt-0.5">${escapeHtml(t.title)}</div>
        <div class="text-[11px] text-slate-500 mt-0.5">${t.qs.length} câu luyện tập</div>
      </div>
      <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 shrink-0"></i>
    </button>`).join('');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}
function openTopicReviewModal(idx) {
  const t = TOPIC_REVIEWS[idx];
  if (!t) return;
  document.getElementById('topicModalHead').textContent = `${t.unit} • Ôn theo chủ điểm`;
  document.getElementById('topicModalBody').innerHTML = `
    <div class="text-lg font-extrabold text-slate-900">${escapeHtml(t.title)}</div>
    <p class="text-slate-600 leading-relaxed">${escapeHtml(t.desc)}</p>
    <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
      <div>
        <div class="font-bold text-slate-900">${escapeHtml(t.exEn)}</div>
        <div class="text-xs text-slate-600 mt-0.5">${escapeHtml(t.exVi)}</div>
      </div>
      <button onclick="speakText('${escapeHtml(t.exEn).replace(/'/g, "\\'")}')" class="p-2 rounded-lg bg-white text-[#0D7A5F] shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></button>
    </div>
    ${t.bcUrl ? `<a href="${t.bcUrl}" target="_blank" rel="noopener noreferrer" class="block p-3.5 rounded-xl bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 space-y-1 transition"><div class="text-[11px] font-bold text-[#0D7A5F]">${escapeHtml(t.bcTitle)}</div><div class="font-bold text-slate-900 underline inline-flex items-center gap-1">Tra cứu từ vựng &amp; ngữ pháp chuẩn trên British Council Teens ↗</div></a>` : ''}
    <button onclick="startTopicPractice(${idx})" class="w-full py-3 rounded-xl bg-[#0D7A5F] hover:bg-[#0A624C] text-white font-bold">Luyện ${t.qs.length} câu →</button>`;
  document.getElementById('topicReviewModal').classList.remove('hidden');
  document.getElementById('topicReviewModal').classList.add('flex');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}
function closeTopicReviewModal() { document.getElementById('topicReviewModal').classList.add('hidden'); document.getElementById('topicReviewModal').classList.remove('flex'); }
function startTopicPractice(idx, qIdx = 0) {
  const t = TOPIC_REVIEWS[idx];
  if (!t) return;
  if (qIdx >= t.qs.length) {
    logStudyActivity(2);
    document.getElementById('topicModalBody').innerHTML = `<div class="p-4 rounded-xl bg-emerald-50 text-emerald-800 font-bold text-center space-y-2"><div>Hoàn thành chủ điểm "${escapeHtml(t.title)}"!</div><button onclick="closeTopicReviewModal()" class="px-4 py-2 rounded-xl bg-[#0D7A5F] text-white text-xs">Đóng</button></div>`;
    return;
  }
  const q = t.qs[qIdx];
  document.getElementById('topicModalBody').innerHTML = `
    <div class="text-xs font-bold text-[#0D7A5F]">Câu ${qIdx + 1}/${t.qs.length}</div>
    <div class="text-base font-extrabold text-slate-900">${escapeHtml(q.q)}</div>
    <div class="grid grid-cols-2 gap-2">${q.opts.map((o, k) => `<button onclick="answerTopicQ(${idx}, ${qIdx}, '${escapeHtml(o).replace(/'/g, "\\'")}', this)" class="p-3 rounded-xl border border-slate-200 hover:border-[#0D7A5F] text-left font-semibold flex items-center gap-2"><span class="w-6 h-6 rounded bg-slate-100 text-center leading-6 text-xs font-bold">${['A','B','C','D'][k]}</span><span>${escapeHtml(o)}</span></button>`).join('')}</div>`;
}
function answerTopicQ(idx, qIdx, opt, btn) {
  const q = TOPIC_REVIEWS[idx].qs[qIdx];
  const ok = opt === q.ans;
  btn.className = 'p-3 rounded-xl border text-left font-bold flex items-center gap-2 ' + (ok ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-rose-400 bg-rose-50 text-rose-700');
  setTimeout(() => startTopicPractice(idx, qIdx + 1), 650);
}

// 2-Column Reading Studio Modal (with Font Size, Bilingual & British Council Teens Lookup)
let activeRsKey = 'air';
let rsFontSize = 14;
let rsBilingual = false;
const READING_VI_TRANS = {
  air: ['A. Ô nhiễm không khí đô thị đang trở thành thách thức y tế nghiêm trọng tại nhiều thành phố phát triển nhanh.', 'B. Đầu tư giao thông công cộng và không gian xanh giúp giảm phát thải và nâng cao chất lượng sống.'],
  tech: ['A. Tự động hóa nhanh chóng đã thay đổi cả ngành sản xuất lẫn dịch vụ, làm tăng nhu cầu kỹ năng phân tích và giao tiếp.', 'B. Lịch sử cho thấy cách mạng công nghệ ban đầu gây gián đoạn việc làm trước khi tạo ra các ngành nghề mới.'],
  edu: ['A. Giáo dục song ngữ giúp trẻ rèn khả năng kiểm soát nhận thức và tư duy linh hoạt vượt trội.', 'B. Tuy nhiên, triển khai hiệu quả đòi hỏi đầu tư đào tạo giáo viên và học liệu phù hợp văn hóa.']
};
let customRsPassage = null;
function openReadingStudioModal(keyOrObj = 'air') {
  if (keyOrObj && typeof keyOrObj === 'object') {
    customRsPassage = keyOrObj;
    activeRsKey = keyOrObj.id || 'custom';
  } else {
    customRsPassage = null;
    activeRsKey = keyOrObj || 'air';
  }
  renderReadingStudioBody();
  document.getElementById('readingStudioModal').classList.remove('hidden');
  document.getElementById('readingStudioModal').classList.add('flex');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}
function lookupWordFromPassage(raw) {
  const clean = String(raw || '').replace(/[^a-zA-Z-]/g, '').trim();
  if (!clean) return;
  const inp = document.getElementById('rsLookupInput');
  if (inp) inp.value = clean;
  lookupInReadingStudio();
}

function renderReadingStudioBody() {
  const key = activeRsKey;
  const p = customRsPassage
    ? {
        title: customRsPassage.title || 'Reading Practice',
        level: customRsPassage.level || 'B1',
        source: customRsPassage.source || 'VietJack THPT • Global Success',
        paragraphs: customRsPassage.paragraphs || [customRsPassage.passage || ''],
        viPars: customRsPassage.viTranslations || [],
        questions: customRsPassage.questions || []
      }
    : {
        title: key === 'air' ? 'Urban Air & Environment' : key === 'tech' ? 'Automation & Future Skills' : 'Bilingual Cognitive Flexibility',
        level: key === 'tech' ? 'B2' : 'B1',
        source: 'Cambridge English • British Council Teens',
        paragraphs: (READING_PASSAGES[key] || READING_PASSAGES.air).paragraphs,
        viPars: READING_VI_TRANS[key] || [],
        questions: (READING_PASSAGES[key] || READING_PASSAGES.air).questions
      };
  document.getElementById('rsTitle').textContent = p.title;
  document.getElementById('rsBadge').textContent = p.level;
  const passageBox = document.getElementById('rsPassageText');
  passageBox.style.fontSize = rsFontSize + 'px';
  const makeClickableWords = (htmlStr) => htmlStr.replace(/(<[^>]+>)|([a-zA-Z'-]+)/g, (m, tag, word) => tag ? tag : `<span onclick="lookupWordFromPassage('${word.replace(/'/g, "\\'")}')" class="cursor-pointer hover:bg-emerald-100 rounded px-0.5 transition">${word}</span>`);
  const sourceBanner = `<div class="mb-3 px-3 py-2 rounded-xl bg-slate-100 text-[11px] font-bold text-slate-600 flex items-center justify-between gap-2"><span>📚 Nguồn trích dẫn: <strong class="text-[#0D7A5F]">${escapeHtml(p.source)}</strong></span><span class="text-slate-400">Chạm vào từ bất kỳ để tra nghĩa</span></div>`;
  passageBox.innerHTML = sourceBanner + p.paragraphs.map((par, i) => `<p class="leading-relaxed">${makeClickableWords(par)}</p>${rsBilingual && p.viPars[i] ? `<p class="text-emerald-800 bg-emerald-50/70 p-2.5 rounded-xl text-xs">${escapeHtml(p.viPars[i])}</p>` : ''}`).join('');
  document.getElementById('rsQuestionsBox').innerHTML = p.questions.map((i, qIdx) => {
    const isMcq = Array.isArray(i.opts) && i.opts.length > 0;
    const optsHtml = isMcq
      ? `<div class="grid grid-cols-1 gap-1.5">${i.opts.map((opt, oi) => `<button type="button" onclick="this.parentElement.querySelectorAll('button').forEach(b=>b.className='w-full text-left px-3 py-2 rounded-xl border text-xs font-semibold bg-white border-slate-200'); this.className='w-full text-left px-3 py-2 rounded-xl border text-xs font-bold ' + (${oi}===${i.ans}?'bg-emerald-50 border-emerald-500 text-emerald-800':'bg-rose-50 border-rose-400 text-rose-700'); const e=document.getElementById('rs-exp-${qIdx}'); if(e) e.classList.remove('hidden');" class="w-full text-left px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold hover:border-emerald-400">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`).join('')}</div>`
      : `<div class="flex gap-1.5">${['TRUE', 'FALSE', 'NOT GIVEN'].map(ans => `<button type="button" onclick="this.parentElement.querySelectorAll('button').forEach(b=>b.className='px-2.5 py-1 rounded-lg border text-[11px] font-bold bg-white border-slate-200'); this.className='px-2.5 py-1 rounded-lg border text-[11px] font-bold ' + ('${ans}'==='${i.ans}'?'bg-emerald-50 border-emerald-500 text-emerald-800':'bg-rose-50 border-rose-400 text-rose-700'); const e=document.getElementById('rs-exp-${qIdx}'); if(e) e.classList.remove('hidden');" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-bold">${ans}</button>`).join('')}</div>`;
    return `
      <div class="p-3.5 rounded-xl border border-slate-200 space-y-2 bg-white">
        <div class="font-bold text-slate-900 text-xs sm:text-sm">${escapeHtml(i.q)}</div>
        ${optsHtml}
        ${i.exp ? `<div id="rs-exp-${qIdx}" class="hidden text-[11px] text-emerald-800 bg-emerald-50/70 p-2 rounded-lg">💡 ${escapeHtml(i.exp)}</div>` : ''}
      </div>`;
  }).join('');
}
function adjustReadingFont(delta) { rsFontSize = Math.min(20, Math.max(12, rsFontSize + delta)); renderReadingStudioBody(); }
function toggleReadingBilingual() {
  rsBilingual = !rsBilingual;
  const btn = document.getElementById('rsBilingualBtn');
  if (btn) btn.className = 'px-3 py-1.5 rounded-xl text-xs font-bold ' + (rsBilingual ? 'bg-[#0D7A5F] text-white' : 'bg-slate-100 text-slate-700');
  renderReadingStudioBody();
}
function openBritishCouncilLookup() {
  const q = (document.getElementById('rsLookupInput')?.value || '').trim();
  const url = q ? 'https://learnenglishteens.britishcouncil.org/search?keys=' + encodeURIComponent(q) : 'https://learnenglishteens.britishcouncil.org/vocabulary';
  window.open(url, '_blank', 'noopener,noreferrer');
}
function closeReadingStudioModal() { document.getElementById('readingStudioModal').classList.add('hidden'); document.getElementById('readingStudioModal').classList.remove('flex'); }
function playReadingStudioAudio() {
  const pars = customRsPassage ? (customRsPassage.paragraphs || [customRsPassage.passage || '']) : (READING_PASSAGES[activeRsKey] || READING_PASSAGES.air).paragraphs;
  speakText(pars.map(x => x.replace(/<[^>]+>/g, '')).join(' '));
}
function lookupInReadingStudio() {
  const q = (document.getElementById('rsLookupInput')?.value || '').trim().toLowerCase();
  const box = document.getElementById('rsLookupBox');
  if (!q || !box) return;
  const hit = VOCAB_DATA.find(v => v.word.toLowerCase() === q) || VOCAB_DATA.find(v => v.word.toLowerCase().includes(q));
  box.classList.remove('hidden');
  box.innerHTML = hit
    ? `<strong>${escapeHtml(hit.word)}</strong> ${escapeHtml(hit.ipa || '')}: ${escapeHtml(hit.vi)} • <a href="https://learnenglishteens.britishcouncil.org/search?keys=${encodeURIComponent(hit.word)}" target="_blank" rel="noopener noreferrer" class="underline font-bold">Xem trên British Council Teens ↗</a>`
    : `Chưa có "${escapeHtml(q)}" trong kho nội bộ. <a href="https://learnenglishteens.britishcouncil.org/search?keys=${encodeURIComponent(q)}" target="_blank" rel="noopener noreferrer" class="underline font-bold">Tra trực tiếp trên British Council Teens ↗</a>`;
}

// Sổ lỗi sai ("Sai đâu, ôn đó")
function renderMistakesPage() {
  const list = state.weakWords || [];
  const cnt = document.getElementById('mistakePageCount');
  const box = document.getElementById('mistakePageList');
  if (cnt) cnt.textContent = `${list.length} từ cần ôn`;
  if (!box) return;
  box.innerHTML = list.length ? list.map(wid => {
    const word = wid.includes(':') ? wid.split(':')[1] : wid;
    return `<div class="p-3 rounded-xl border border-rose-200 bg-rose-50/40 flex items-center justify-between gap-2"><strong class="text-slate-900">${escapeHtml(word)}</strong><div class="flex gap-1.5"><button onclick="speakText('${escapeHtml(word).replace(/'/g, "\\'")}')" class="px-2 py-1 rounded bg-white border text-indigo-600">🔊</button><button onclick="clearWeakWord('${escapeHtml(wid).replace(/'/g, "\\'")}')" class="px-2 py-1 rounded bg-emerald-600 text-white font-bold">Đã thuộc</button></div></div>`;
  }).join('') : '<p class="text-slate-500 col-span-full">Chưa có câu hay từ nào cần chữa trong Sổ lỗi sai.</p>';
}
function clearWeakWord(wid) {
  state.weakWords = (state.weakWords || []).filter(x => x !== wid);
  saveState(); renderMistakeBank(); renderMistakesPage();
}
function startFiveQuickCheck() {
  const box = document.getElementById('fiveCheckBox');
  if (!box) return;
  const pool = VOCAB_DATA.filter(v => v.vi && v.vi.length > 3);
  if (pool.length < 4) return;
  const qs = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
  box.classList.remove('hidden');
  box.innerHTML = `<div class="font-bold text-sm text-slate-900">Thử sức 5 câu chẩn đoán nhanh</div>` + qs.map((q, i) => {
    const opts = [q, ...pool.filter(x => x.word !== q.word).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
    return `<div class="p-3 rounded-xl border border-slate-200 space-y-2 text-xs"><div class="font-bold">${i + 1}. ${escapeHtml(q.word)}</div><div class="grid grid-cols-2 gap-1.5">${opts.map(o => `<button onclick="this.className='p-2 rounded-lg border text-left font-bold ' + ('${escapeHtml(o.word).replace(/'/g, "\\'")}'==='${escapeHtml(q.word).replace(/'/g, "\\'")}' ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-rose-50 border-rose-400 text-rose-700')" class="p-2 rounded-lg border border-slate-200 text-left">${escapeHtml(o.vi)}</button>`).join('')}</div></div>`;
  }).join('');
}

// Lớp học (Classes)
function renderMyClasses() {
  const box = document.getElementById('myClassesList');
  if (!box) return;
  const list = state.classes || [];
  box.innerHTML = list.length ? list.map(c => `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"><div><strong class="text-slate-900">${escapeHtml(c.name)}</strong> <span class="font-mono text-[11px] text-[#0D7A5F]">(${escapeHtml(c.code)})</span></div><span class="text-[11px] text-slate-500">${escapeHtml(c.role || 'Học viên')}</span></div>`).join('') : '<p class="text-slate-400">Chưa có lớp nào. Nhập mã lớp hoặc bấm "+ Tạo lớp" ở trên.</p>';
}
function joinClassByCode() {
  const code = (document.getElementById('joinClassCodeInput')?.value || '').trim().toUpperCase();
  if (code.length < 4) return showToast('Vui lòng nhập mã lớp hợp lệ (tối thiểu 4 ký tự).');
  state.classes = state.classes || [];
  if (!state.classes.some(c => c.code === code)) state.classes.unshift({ code, name: `Lớp Tiếng Anh ${code}`, role: 'Thành viên' });
  document.getElementById('joinClassCodeInput').value = '';
  saveState(); renderMyClasses(); showToast(`Đã tham gia lớp ${code}!`);
}
function createNewClassRoom() {
  const code = 'HQMT-' + Math.floor(1000 + Math.random() * 8999);
  state.classes = state.classes || [];
  state.classes.unshift({ code, name: `Lớp Tiếng Anh của ${currentUser ? currentUser.name : 'tôi'}`, role: 'Giáo viên / Tạo lớp' });
  saveState(); renderMyClasses(); showToast(`Đã tạo lớp mới! Mã lớp: ${code}`);
}

// Tra cứu & Tải lại Chứng nhận PDF
async function lookupCertificateByCode(e) {
  e.preventDefault();
  const code = (document.getElementById('certLookupInput')?.value || '').trim().toUpperCase();
  const box = document.getElementById('certLookupResult');
  if (!code || !box) return;
  let found = (state.issuedCerts || []).find(c => c.code === code);
  try {
    const res = await apiFetch('/api/certificates/lookup?code=' + encodeURIComponent(code));
    if (res.ok) {
      const data = await res.json();
      if (data.certificate) found = data.certificate;
    }
  } catch (err) {}

  box.classList.remove('hidden');
  if (!found) {
    box.className = 'p-5 rounded-2xl border border-rose-200 bg-rose-50 text-xs font-semibold text-rose-700';
    box.textContent = `Không tìm thấy mã chứng nhận "${code}" trên máy chủ.`;
    return;
  }
  window._lastLookedUpCert = found;
  box.className = 'p-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 space-y-2 text-xs sm:text-sm';
  box.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <strong class="text-emerald-900">✓ Chứng nhận hợp lệ: ${escapeHtml(found.code)}</strong>
      <button onclick="downloadCertificatePDF(window._lastLookedUpCert)" class="px-4 py-2 rounded-xl bg-[#0D7A5F] hover:bg-[#0A624C] text-white text-xs font-bold inline-flex items-center gap-1.5">📥 Tải lại Chứng nhận PDF</button>
    </div>
    <div>Học viên: <strong>${escapeHtml(found.studentName)}</strong> • Trình độ: <strong>${escapeHtml(found.level)}</strong></div>
    <div class="text-xs text-slate-600">Từ vựng: ${found.masteredCount} từ • Lộ trình: ${found.daysDone}/30 ngày • XP: ${found.xp} • Ngày cấp: ${escapeHtml(found.issueDate)}</div>`;
}

function renderMyIssuedCerts() {
  const box = document.getElementById('myIssuedCertsList');
  if (!box) return;
  const list = state.issuedCerts || [];
  box.innerHTML = list.length ? list.map((c, idx) => `
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
      <div><strong class="font-mono text-[#0D7A5F]">${escapeHtml(c.code)}</strong> — ${escapeHtml(c.studentName)} (${escapeHtml(c.issueDate)})</div>
      <button onclick="downloadCertificatePDF(state.issuedCerts[${idx}])" class="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#0D7A5F] font-bold">Tải PDF</button>
    </div>`).join('') : '<p class="text-slate-400">Chưa có chứng nhận nào được cấp. Hãy mở mục "Chứng nhận PDF" để tạo.</p>';
}

// Nhập đề tự luyện (TXT / Dán câu hỏi)
function openImportExamModal() { document.getElementById('importExamModal').classList.remove('hidden'); document.getElementById('importExamModal').classList.add('flex'); }
function closeImportExamModal() { document.getElementById('importExamModal').classList.add('hidden'); document.getElementById('importExamModal').classList.remove('flex'); }
function fillSampleCustomExam() {
  document.getElementById('customExamText').value = '1. She ___ to English class every morning. A. go B. goes C. going D. gone\n2. They have lived here ___ 2020. A. for B. since C. in D. at';
  document.getElementById('customExamAns').value = '1.B 2.B';
}
function loadExamTxtFile(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => { document.getElementById('customExamText').value = String(r.result || ''); };
  r.readAsText(file);
}
function startCustomImportedExam() {
  const lines = (document.getElementById('customExamText').value || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  if (!lines.length) return showToast('Vui lòng nhập ít nhất 1 câu hỏi.');
  const ansMap = {};
  (document.getElementById('customExamAns').value || '').toUpperCase().split(/\s+/).forEach(tok => {
    const m = tok.match(/^(\d+)[\.:]?([A-D])$/);
    if (m) ansMap[m[1]] = m[2];
  });
  closeImportExamModal();
  switchPracticeSub('quiz');
  const box = document.getElementById('quizContainer');
  if (box) {
    box.innerHTML = `<div class="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold">Đề tự nhập (${lines.length} câu):</div>` + lines.map((ln, idx) => {
      const qn = String(idx + 1);
      const ans = ansMap[qn] || '';
      return `<div class="p-3 rounded-xl border border-slate-200 space-y-2 text-xs"><div class="font-semibold">${escapeHtml(ln)}</div><div class="flex gap-1.5">${['A','B','C','D'].map(L => `<button onclick="this.className='px-3 py-1 rounded-lg border font-bold ' + ('${L}'==='${ans}'?'bg-emerald-50 border-emerald-500 text-emerald-800':'bg-rose-50 border-rose-400 text-rose-700')" class="px-3 py-1 rounded-lg border border-slate-200 bg-white font-bold">${L}</button>`).join('')}</div></div>`;
    }).join('');
  }
}

// 1. Lộ trình 3 Cấp độ (Cơ bản -> Nâng cao -> Cao cấp)
const TIER_PATHWAYS = {
  basic: [
    { title: 'Từ vựng nền tảng', desc: '15 từ/ngày về gia đình, công việc, thói quen và giao tiếp hằng ngày.', action: "switchTab('vocab')", btn: 'Học Từ vựng' },
    { title: 'Ngữ pháp cốt lõi', desc: '12 thì cơ bản, danh từ, mạo từ, giới từ và câu hỏi đơn giản.', action: "switchTab('roots')", btn: 'Luyện Ngữ pháp' },
    { title: 'Giao tiếp phản xạ', desc: 'Nghe & nói các mẫu câu chào hỏi, đặt món, hỏi đường chuẩn IPA.', action: "switchTab('speaking')", btn: 'Thực hành Nói' }
  ],
  intermediate: [
    { title: 'Từ vựng B1–B2', desc: 'Collocations, Phrasal Verbs và từ vựng học thuật theo chủ đề xã hội.', action: "switchTab('vocab')", btn: 'Mở Flashcards' },
    { title: 'Cấu trúc Nâng cao', desc: 'Câu bị động, mệnh đề quan hệ, câu điều kiện loại 1–3 & so sánh kép.', action: "switchTab('roots')", btn: 'Ôn Cấu trúc' },
    { title: 'Đọc hiểu & Viết đoạn', desc: 'Luyện True/False/Not Given, điền từ ngữ cảnh và viết đoạn mạch lạc.', action: "switchTab('practice')", btn: 'Vào Luyện đề' }
  ],
  advanced: [
    { title: 'Từ vựng C1–C2', desc: 'Từ vựng tinh tế, thành ngữ (Idioms), từ đồng nghĩa học thuật & phân tích sắc thái.', action: "switchTab('roots')", btn: 'Mở Kho Idioms' },
    { title: 'Đảo ngữ & Nhấn mạnh', desc: 'Đảo ngữ (Not only... but also), câu chẻ (Cleft sentences) & giả định cách.', action: "switchTab('roots')", btn: 'Thử thách Câu' },
    { title: 'Tranh luận & Tiểu luận', desc: 'Luyện viết bài luận phân tích chuyên sâu và đàm phán tình huống C1–C2.', action: "switchTab('speaking')", btn: 'Roleplay C1–C2' }
  ]
};
function selectTierPath(tier = 'basic') {
  document.querySelectorAll('.tier-btn').forEach(b => {
    const on = b.dataset.tier === tier;
    b.className = 'tier-btn px-3 py-1.5 rounded-xl text-xs font-bold ' + (on ? 'bg-[#0D7A5F] text-white' : 'bg-slate-100 text-slate-700');
  });
  const box = document.getElementById('tierPathwayBody');
  if (!box) return;
  const items = TIER_PATHWAYS[tier] || TIER_PATHWAYS.basic;
  box.innerHTML = items.map((x, idx) => `
    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3">
      <div class="space-y-1">
        <div class="text-[11px] font-bold text-[#0D7A5F]">Bước ${idx + 1}</div>
        <div class="text-sm font-extrabold text-slate-900">${escapeHtml(x.title)}</div>
        <p class="text-slate-600 leading-relaxed">${escapeHtml(x.desc)}</p>
      </div>
      <button onclick="${x.action}" class="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0D7A5F] text-[#0D7A5F] font-bold text-left flex items-center justify-between">
        <span>${escapeHtml(x.btn)}</span><span>→</span>
      </button>
    </div>`).join('');
}

// 2. Hội thoại Thực tế & Roleplay (3 Cấp độ)
const ROLEPLAY_SCENES = {
  basic: {
    partner: 'Barista (AI)',
    line: 'Good morning! What can I get started for you today?',
    vi: 'Chào buổi sáng! Hôm nay bạn muốn gọi đồ uống gì?',
    opts: [
      { text: 'I would like an iced latte with less sugar, please.', ok: true, fb: 'Rất tự nhiên và lịch sự! (Cơ bản A1–A2)' },
      { text: 'I am go to coffee yesterday.', ok: false, fb: 'Sai ngữ pháp thì và cấu trúc câu.' },
      { text: 'Give me water fast now.', ok: false, fb: 'Thiếu lịch sự trong giao tiếp thực tế.' }
    ]
  },
  intermediate: {
    partner: 'Interviewer (AI)',
    line: 'Could you tell me about a challenge you overcame in your previous project?',
    vi: 'Bạn có thể kể về một thử thách bạn đã vượt qua ở dự án trước không?',
    opts: [
      { text: 'Certainly. When we faced a tight deadline, I prioritized key tasks and coordinated daily check-ins.', ok: true, fb: 'Tuyệt vời! Trả lời có cấu trúc rõ ràng, dùng từ vựng B2 chuẩn xác.' },
      { text: 'No, I never have any work before.', ok: false, fb: 'Câu trả lời quá ngắn và thiếu chuyên nghiệp.' },
      { text: 'Because deadline is very hard so I sleep.', ok: false, fb: 'Sai ngữ pháp (không dùng Because... so cùng lúc).' }
    ]
  },
  advanced: {
    partner: 'Executive Partner (AI)',
    line: 'While your proposal looks promising, the upfront implementation cost exceeds our quarterly budget.',
    vi: 'Dù đề xuất của bạn rất triển vọng, chi phí triển khai ban đầu đang vượt ngân sách quý của chúng tôi.',
    opts: [
      { text: 'I completely understand your concern. Should we phase the rollout over two quarters, we can significantly mitigate the initial outlay.', ok: true, fb: 'Xuất sắc! Dùng đảo ngữ điều kiện "Should we..." và collocation "mitigate the initial outlay" chuẩn C1–C2.' },
      { text: 'Our price is fixed, you must pay everything now.', ok: false, fb: 'Thiếu tính đàm phán và linh hoạt.' },
      { text: 'Maybe we can cheapen the cost little bit.', ok: false, fb: 'Cách diễn đạt chưa tự nhiên trong môi trường cấp cao.' }
    ]
  }
};
function renderRoleplay() {
  const key = document.getElementById('roleplaySelect')?.value || 'basic';
  const s = ROLEPLAY_SCENES[key] || ROLEPLAY_SCENES.basic;
  const box = document.getElementById('roleplayBody');
  if (!box) return;
  box.innerHTML = `
    <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start justify-between gap-3">
      <div>
        <div class="text-[11px] font-bold text-[#0D7A5F] uppercase">${escapeHtml(s.partner)}</div>
        <div class="font-bold text-slate-900 mt-0.5">"${escapeHtml(s.line)}"</div>
        <div class="text-xs text-slate-600 mt-1">${escapeHtml(s.vi)}</div>
      </div>
      <button onclick="speakText('${escapeHtml(s.line).replace(/'/g, "\\'")}')" class="p-2 rounded-xl bg-white border border-emerald-200 text-[#0D7A5F] shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></button>
    </div>
    <div class="space-y-2" id="roleplayOpts">${s.opts.map((o, i) => `<button onclick="pickRoleplayOpt('${key}', ${i}, this)" class="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-[#0D7A5F] bg-slate-50 font-semibold">${escapeHtml(o.text)}</button>`).join('')}</div>
    <div id="roleplayFeedback" class="hidden p-3 rounded-xl text-xs font-semibold"></div>`;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}
function pickRoleplayOpt(key, idx, btn) {
  const o = ROLEPLAY_SCENES[key].opts[idx];
  const fb = document.getElementById('roleplayFeedback');
  btn.className = 'w-full text-left p-3 rounded-xl border font-bold ' + (o.ok ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-rose-400 bg-rose-50 text-rose-700');
  if (fb) {
    fb.classList.remove('hidden');
    fb.className = 'p-3 rounded-xl text-xs font-semibold ' + (o.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-700');
    fb.textContent = o.fb;
  }
  if (o.ok) { speakText(o.text); logStudyActivity(2); }
}

// 3. Luyện Biến Đổi & Viết Lại Câu (3 Cấp độ)
const SENTENCE_TRANSFORMS = {
  basic: {
    origin: 'She cleans the classroom every afternoon. (Chuyển sang Câu bị động)',
    opts: ['The classroom is cleaned every afternoon.', 'The classroom was clean every afternoon.', 'The classroom is cleaning by her.'],
    ans: 'The classroom is cleaned every afternoon.',
    note: 'Hiện tại đơn bị động: S + am/is/are + V3/ed.'
  },
  intermediate: {
    origin: '"I will submit the report tomorrow," Minh said. (Chuyển sang Câu gián tiếp)',
    opts: ['Minh said that he would submit the report the next day.', 'Minh said that he will submit the report tomorrow.', 'Minh told that he submitted the report.'],
    ans: 'Minh said that he would submit the report the next day.',
    note: 'Lùi thì: will → would; tomorrow → the next day.'
  },
  advanced: {
    origin: 'He not only speaks fluent English but also writes academic essays. (Viết lại bằng Đảo ngữ)',
    opts: ['Not only does he speak fluent English, but he also writes academic essays.', 'Not only he speaks fluent English, but also writes academic essays.', 'Only not does he speak fluent English but also writes.'],
    ans: 'Not only does he speak fluent English, but he also writes academic essays.',
    note: 'Đảo ngữ với "Not only": Not only + trợ động từ + S + V(nguyên mẫu)...'
  }
};
function loadSentenceTransform(lvl = 'basic') {
  document.querySelectorAll('.st-btn').forEach(b => {
    const on = b.dataset.lvl === lvl;
    b.className = 'st-btn px-3 py-1 rounded-lg text-xs font-bold ' + (on ? 'bg-[#0D7A5F] text-white' : 'bg-slate-100 text-slate-700');
  });
  const item = SENTENCE_TRANSFORMS[lvl] || SENTENCE_TRANSFORMS.basic;
  const box = document.getElementById('sentenceTransformBox');
  if (!box) return;
  box.innerHTML = `
    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900">${escapeHtml(item.origin)}</div>
    <div class="space-y-2">${item.opts.map((o, i) => `<button onclick="pickSentenceTransform('${lvl}', ${i}, this)" class="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-[#0D7A5F] bg-white font-semibold">${escapeHtml(o)}</button>`).join('')}</div>
    <div id="stFeedback" class="hidden p-3 rounded-xl text-xs font-semibold"></div>`;
}
function pickSentenceTransform(lvl, idx, btn) {
  const item = SENTENCE_TRANSFORMS[lvl];
  const chosen = item.opts[idx];
  const ok = chosen === item.ans;
  btn.className = 'w-full text-left p-3 rounded-xl border font-bold ' + (ok ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-rose-400 bg-rose-50 text-rose-700');
  const fb = document.getElementById('stFeedback');
  if (fb) {
    fb.classList.remove('hidden');
    fb.className = 'p-3 rounded-xl text-xs font-semibold ' + (ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-700');
    fb.textContent = (ok ? '✓ Chính xác! ' : '✕ Chưa đúng. ') + item.note;
  }
  if (ok) logStudyActivity(2);
}

// 4. Thử Thách Phản Xạ Dịch Nhanh 45s
let reflexSec = 45, reflexScore = 0, reflexTimerId = null, reflexTarget = null;
function startReflexChallenge() {
  clearInterval(reflexTimerId);
  reflexSec = 45; reflexScore = 0;
  nextReflexQuestion();
  reflexTimerId = setInterval(() => {
    if (reflexSec > 0) {
      reflexSec--;
      const tEl = document.getElementById('reflexTimerLabel');
      if (tEl) tEl.textContent = reflexSec + 's';
    } else {
      clearInterval(reflexTimerId);
      const box = document.getElementById('reflexBox');
      if (box) box.innerHTML = `<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 font-bold text-amber-900">⏱ Hết giờ! Tổng điểm phản xạ: ${reflexScore} điểm!</div>`;
    }
  }, 1000);
}
function nextReflexQuestion() {
  const lvl = document.getElementById('reflexLevelSelect')?.value || 'basic';
  const pool = VOCAB_DATA.filter(v => v.vi && v.vi.length > 2);
  if (pool.length < 4) return;
  const filtered = lvl === 'basic' ? pool.slice(0, 300) : lvl === 'intermediate' ? pool.slice(250, 650) : pool.slice(550);
  const src = filtered.length >= 4 ? filtered : pool;
  reflexTarget = src[Math.floor(Math.random() * src.length)];
  const opts = [reflexTarget, ...pool.filter(x => x.word !== reflexTarget.word).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
  const box = document.getElementById('reflexBox');
  if (!box) return;
  box.innerHTML = `
    <div class="flex justify-between font-bold text-xs mb-2"><span>Điểm: <strong class="text-[#0D7A5F]">${reflexScore}</strong></span><span id="reflexTimerLabel" class="font-mono text-rose-600">${reflexSec}s</span></div>
    <div class="text-lg font-extrabold text-slate-900 mb-3">${escapeHtml(reflexTarget.word)}</div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${opts.map(o => `<button onclick="pickReflex('${escapeHtml(o.word).replace(/'/g, "\\'")}')" class="p-2.5 rounded-xl border border-slate-200 hover:border-[#0D7A5F] bg-slate-50 text-left font-semibold">${escapeHtml(o.vi)}</button>`).join('')}</div>`;
}
function pickReflex(w) {
  if (reflexSec <= 0 || !reflexTarget) return;
  if (w === reflexTarget.word) reflexScore += 10;
  nextReflexQuestion();
}

// Tài liệu Tiếng Anh THPT Lớp 10, 11, 12 (Global Success - Tham khảo VietJack)
const THPT_CURRICULUM = {
  '10': {
    vietjackUrl: 'https://vietjack.com/tieng-anh-10-kn/index.jsp',
    units: [
      { unit: 'Unit 1: Family Life', grammar: 'Thì Hiện tại đơn (Present Simple) vs Hiện tại tiếp diễn (Present Continuous)', vocab: ['breadwinner (/ˈbredwɪnə/): trụ cột gia đình', 'homemaker (/ˈhəʊmmeɪkə/): người nội trợ', 'gratitude (/ˈɡrætɪtjuːd/): lòng biết ơn'], quiz: { q: 'My mother usually ___ dinner, but today my father ___ it.', opts: ['cooks / is cooking', 'is cooking / cooks', 'cooked / cooks'], ans: 'cooks / is cooking' } },
      { unit: 'Unit 2: Humans and the Environment', grammar: 'Thì Tương lai (will vs be going to) & Câu bị động (Passive Voice)', vocab: ['carbon footprint: dấu chân carbon', 'sustainable (/səˈsteɪnəbl/): bền vững', 'eco-friendly: thân thiện môi trường'], quiz: { q: 'More trees ___ in our schoolyard next month.', opts: ['will plant', 'will be planted', 'are planting'], ans: 'will be planted' } },
      { unit: 'Unit 3: Music', grammar: 'Câu ghép (FANBOYS) & Động từ nguyên mẫu có to / không to', vocab: ['talented (/ˈtæləntɪd/): tài năng', 'audience (/ˈɔːdiəns/): khán giả', 'instrument (/ˈɪnstrəmənt/): nhạc cụ'], quiz: { q: 'The concert was exciting, ___ we stayed until the end.', opts: ['so', 'but', 'or'], ans: 'so' } },
      { unit: 'Unit 4: For a Better Community', grammar: 'Thì Quá khứ đơn vs Quá khứ tiếp diễn (when / while) & Tính từ đuôi -ed / -ing', vocab: ['volunteer (/ˌvɒlənˈtɪə/): tình nguyện viên', 'donate (/dəʊˈneɪt/): quyên góp', 'meaningful: ý nghĩa'], quiz: { q: 'While they ___ clothes, it started to rain.', opts: ['collected', 'were collecting', 'collect'], ans: 'were collecting' } }
    ]
  },
  '11': {
    vietjackUrl: 'https://vietjack.com/tieng-anh-11-moi/index.jsp',
    units: [
      { unit: 'Unit 1: A Long and Healthy Life', grammar: 'Thì Quá khứ đơn (Past Simple) vs Hiện tại hoàn thành (Present Perfect)', vocab: ['balanced diet: chế độ ăn cân bằng', 'life expectancy: tuổi thọ trung bình', 'work out: tập thể dục'], quiz: { q: 'She ___ yoga since she moved to this city.', opts: ['practiced', 'has practiced', 'practices'], ans: 'has practiced' } },
      { unit: 'Unit 2: The Generation Gap', grammar: 'Động từ khuyết thiếu: must, have to, should (Nghĩa vụ & Lời khuyên)', vocab: ['generation gap: khoảng cách thế hệ', 'nuclear family: gia đình hạt nhân', 'conflict (/ˈkɒnflɪkt/): xung đột'], quiz: { q: 'You ___ respect your grandparents’ experience.', opts: ['should', 'mustn’t', 'don’t have to'], ans: 'should' } },
      { unit: 'Unit 3: Cities of the Future', grammar: 'Động từ trạng thái (Stative verbs) & Động từ nối (Linking verbs)', vocab: ['skyscraper (/ˈskaɪskreɪpə/): nhà chọc trời', 'infrastructure: cơ sở hạ tầng', 'pedestrian zone: khu đi bộ'], quiz: { q: 'The smart city project ___ very promising.', opts: ['looks', 'is looking', 'looking'], ans: 'looks' } },
      { unit: 'Unit 4: ASEAN and Viet Nam', grammar: 'Danh động từ (Gerunds: V-ing) làm chủ ngữ & tân ngữ', vocab: ['cultural exchange: giao lưu văn hóa', 'leadership skills: kỹ năng lãnh đạo', 'prosperity: sự thịnh vượng'], quiz: { q: '___ English fluently helps students join ASEAN youth forums.', opts: ['Speak', 'Speaking', 'Spoke'], ans: 'Speaking' } }
    ]
  },
  '12': {
    vietjackUrl: 'https://vietjack.com/tieng-anh-12-moi/index.jsp',
    units: [
      { unit: 'Unit 1: Life Stories We Admire', grammar: 'Thì Quá khứ đơn vs Quá khứ tiếp diễn trong kể chuyện tiểu sử', vocab: ['admire (/ədˈmaɪə/): ngưỡng mộ', 'achievement (/əˈtʃiːvmənt/): thành tựu', 'resilience (/rɪˈzɪliəns/): sự kiên cường'], quiz: { q: 'He ___ a famous novel while he was living in Paris.', opts: ['wrote', 'was writing', 'writes'], ans: 'wrote' } },
      { unit: 'Unit 2: A Multicultural World', grammar: 'Mạo từ xác định và bất định (a / an / the / zero article)', vocab: ['cultural diversity: đa dạng văn hóa', 'custom (/ˈkʌstəm/): phong tục', 'assimilate: hòa nhập'], quiz: { q: '___ United Kingdom is home to many international festivals.', opts: ['A', 'An', 'The'], ans: 'The' } },
      { unit: 'Unit 3: Green Living', grammar: 'Động từ đi với giới từ & Mệnh đề quan hệ thay thế cả mệnh đề (, which)', vocab: ['decompose (/ˌdiːkəmˈpəʊz/): phân hủy', 'compost: phân hữu cơ', 'reusable: có thể tái sử dụng'], quiz: { q: 'Students bring reusable bottles, ___ reduces plastic waste.', opts: ['that', 'which', 'what'], ans: 'which' } },
      { unit: 'Unit 4: Urbanisation', grammar: 'Hiện tại hoàn thành với so sánh nhất & So sánh kép (Double Comparatives)', vocab: ['urbanisation: đô thị hóa', 'affordable housing: nhà ở giá phải chăng', 'expand: mở rộng'], quiz: { q: 'The more crowded the city gets, ___ the traffic becomes.', opts: ['worse', 'the worse', 'the worst'], ans: 'the worse' } }
    ]
  }
};
function selectThptGrade(grade = '10') {
  document.querySelectorAll('.thpt-grade-btn').forEach(b => {
    const on = b.dataset.grade === grade;
    b.className = 'thpt-grade-btn px-4 py-2 rounded-xl text-xs font-extrabold ' + (on ? 'bg-white text-[#0D7A5F]' : 'bg-white/15 text-white');
  });
  const data = THPT_CURRICULUM[grade] || THPT_CURRICULUM['10'];
  const box = document.getElementById('thptUnitsGrid');
  if (!box) return;
  box.innerHTML = `
    <div class="flex items-center justify-between bg-white rounded-2xl border border-slate-200 p-4 shadow-sm text-xs">
      <span class="font-bold text-slate-800">Giáo trình Tiếng Anh Lớp ${grade} (Global Success)</span>
      <a href="${data.vietjackUrl}" target="_blank" rel="noopener noreferrer" class="font-bold text-[#0D7A5F] underline">Xem trọn bộ bài giải trên VietJack ↗</a>
    </div>` + data.units.map(u => `
    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3 text-xs sm:text-sm">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-base font-extrabold text-slate-900">${escapeHtml(u.unit)}</h3>
        <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#0D7A5F] text-[11px] font-bold">Lớp ${grade}</span>
      </div>
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"><strong>Ngữ pháp trọng tâm:</strong> ${escapeHtml(u.grammar)}</div>
      <div class="flex flex-wrap gap-1.5">${u.vocab.map(v => { const w = v.split(' (')[0].split(':')[0]; return `<button onclick="speakText('${escapeHtml(w).replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-lg bg-emerald-50/70 border border-emerald-200 text-xs text-slate-800 hover:border-[#0D7A5F]">🔊 ${escapeHtml(v)}</button>`; }).join('')}</div>
      <div class="pt-2 border-t border-slate-100 space-y-2 text-xs">
        <div class="font-bold text-slate-800">Câu hỏi ôn nhanh: ${escapeHtml(u.quiz.q)}</div>
        <div class="flex flex-wrap gap-1.5">${u.quiz.opts.map(o => `<button onclick="this.className='px-3 py-1.5 rounded-lg border font-bold ' + ('${escapeHtml(o).replace(/'/g, "\\'")}'==='${escapeHtml(u.quiz.ans).replace(/'/g, "\\'")}'?'bg-emerald-50 border-emerald-500 text-emerald-800':'bg-rose-50 border-rose-400 text-rose-700')" class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold">${escapeHtml(o)}</button>`).join('')}</div>
      </div>
    </div>`).join('');
}

function updateSecurityTab() {
  const el = document.getElementById('secDeviceInfo');
  if (el) el.textContent = `${navigator.platform || 'Browser'} • ${currentUser ? 'Đã đăng nhập: ' + currentUser.email : 'Chế độ Khách (chưa đăng nhập)'}`;
  const lbl = document.getElementById('secActionBtnLabel');
  if (lbl) lbl.textContent = currentUser ? 'Đổi mật khẩu & Hồ sơ' : 'Đăng nhập để quản lý';
  const badge = document.getElementById('sec2faStatusBadge');
  const actBtn = document.getElementById('sec2faActionBtn');
  const enabled = Boolean(currentUser && currentUser.twoFactorEnabled);
  if (badge) {
    badge.textContent = enabled ? 'Đã bật' : 'Chưa bật';
    badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-bold ' + (enabled ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600');
  }
  if (actBtn) {
    actBtn.textContent = enabled ? 'Quản lý / Tắt xác thực 2 lớp →' : 'Bật xác thực hai lớp →';
  }
}

function renderWebSecurityAlerts(alerts = []) {
  const banner = document.getElementById('webSecurityAlertBanner');
  const msg = document.getElementById('webSecurityAlertMsg');
  const listBox = document.getElementById('securityAlertsList');
  if (banner && msg) {
    if (alerts.length) {
      msg.textContent = `${alerts[0].action}: ${alerts[0].detail || ''} (${alerts[0].device || ''})`;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }
  if (listBox) {
    listBox.innerHTML = alerts.length ? alerts.map(a => `
      <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-0.5">
        <div class="font-bold text-rose-800">${escapeHtml(a.action)}</div>
        <div class="text-rose-700">${escapeHtml(a.detail)} • ${escapeHtml(a.device)}</div>
        <div class="text-[10px] text-rose-500 font-mono">${escapeHtml((a.time || '').replace('T', ' ').slice(0, 19))}</div>
      </div>`).join('') : '<p class="text-slate-400">Không có cảnh báo bảo mật nào chưa đọc.</p>';
  }
}

async function clearWebSecurityAlerts() {
  const banner = document.getElementById('webSecurityAlertBanner');
  if (banner) banner.classList.add('hidden');
  if (!currentUser) return;
  try {
    await apiFetch('/api/security/clear-alerts', { method: 'POST' });
    loadSecurityOverview();
    showToast('Đã đánh dấu đã đọc toàn bộ cảnh báo.');
  } catch (e) {}
}

async function loadSecurityOverview() {
  updateSecurityTab();
  const logsBox = document.getElementById('securityLogsList');
  if (!currentUser) {
    if (logsBox) logsBox.innerHTML = '<p class="text-slate-400">Đăng nhập để xem lịch sử thiết bị và hoạt động bảo mật.</p>';
    renderWebSecurityAlerts([]);
    return;
  }
  try {
    const res = await apiFetch('/api/security/overview');
    if (!res.ok) return;
    const data = await res.json();
    currentUser.twoFactorEnabled = Boolean(data.twoFactorEnabled);
    updateSecurityTab();
    if (data.currentDevice && document.getElementById('secDeviceInfo')) {
      document.getElementById('secDeviceInfo').textContent = `${data.currentDevice} • Phiên này đang hoạt động`;
    }
    if (logsBox) {
      const logs = data.logs || [];
      logsBox.innerHTML = logs.length ? logs.map(lg => `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
          <div>
            <div class="font-bold text-slate-900">${escapeHtml(lg.action)}</div>
            <div class="text-[11px] text-slate-500">${escapeHtml(lg.device)} ${lg.detail ? '• ' + escapeHtml(lg.detail) : ''}</div>
          </div>
          <span class="text-[10px] font-mono text-slate-400 shrink-0">${escapeHtml((lg.time || '').replace('T', ' ').slice(0, 16))}</span>
        </div>`).join('') : '<p class="text-slate-400">Chưa có hoạt động nào được ghi nhận.</p>';
    }
    renderWebSecurityAlerts(data.alerts || []);
  } catch (e) {}
}

function open2faModal() {
  if (!currentUser) { openAuthModal(); return showToast('Vui lòng đăng nhập để cài đặt xác thực hai lớp.'); }
  const body = document.getElementById('twoFaBody');
  if (!body) return;
  if (currentUser.twoFactorEnabled) {
    body.innerHTML = `
      <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">✓ Xác thực hai lớp (Google / Microsoft Authenticator) đang BẬT.</div>
      <form onsubmit="disable2faNow(event)" class="space-y-3">
        <input id="disable2faPass" type="password" required placeholder="Nhập mật khẩu hiện tại để tắt 2FA" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200">
        <button type="submit" class="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold">Tắt xác thực hai lớp</button>
      </form>`;
  } else {
    body.innerHTML = `
      <p class="text-slate-600">Nhập lại mật khẩu, sau đó thêm <strong>HQMT • English Hub</strong> vào <strong>Google Authenticator</strong>, <strong>Microsoft Authenticator</strong> hoặc ứng dụng tạo mã TOTP.</p>
      <form onsubmit="request2faSetup(event)" class="space-y-3">
        <input id="setup2faPass" type="password" required placeholder="Mật khẩu hiện tại" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200">
        <button type="submit" class="w-full py-2.5 rounded-xl bg-[#0D7A5F] hover:bg-[#0A624C] text-white font-bold">Tiếp tục</button>
      </form>`;
  }
  document.getElementById('twoFactorModal').classList.remove('hidden');
  document.getElementById('twoFactorModal').classList.add('flex');
}
function close2faModal() { document.getElementById('twoFactorModal').classList.add('hidden'); document.getElementById('twoFactorModal').classList.remove('flex'); }

async function request2faSetup(e) {
  e.preventDefault();
  const password = document.getElementById('setup2faPass')?.value || '';
  try {
    const res = await apiFetch('/api/auth/2fa/setup', { method: 'POST', body: JSON.stringify({ password }) });
    const data = await res.json();
    if (!res.ok) return showToast(data.error || 'Mật khẩu không đúng');
    const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' + encodeURIComponent(data.otpauthUrl);
    document.getElementById('twoFaBody').innerHTML = `
      <div class="text-center space-y-2">
        <img src="${qrUrl}" alt="QR 2FA" class="w-40 h-40 mx-auto rounded-xl border border-slate-200 p-1 bg-white">
        <div class="text-[11px] text-slate-500">Quét mã QR bằng Google / Microsoft Authenticator hoặc nhập khóa thủ công:</div>
        <div class="p-2 rounded-lg bg-slate-100 font-mono text-xs font-bold select-all break-all">${escapeHtml(data.secret)}</div>
      </div>
      <form onsubmit="verifyAndEnable2fa(event)" class="space-y-3 pt-2">
        <input id="verify2faCode" type="text" inputmode="numeric" maxlength="6" required placeholder="Nhập mã 6 số để kích hoạt" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-center tracking-widest">
        <button type="submit" class="w-full py-2.5 rounded-xl bg-[#0D7A5F] hover:bg-[#0A624C] text-white font-bold">Xác nhận &amp; Bật 2FA</button>
      </form>`;
  } catch (err) { showToast('Lỗi kết nối máy chủ.'); }
}

async function verifyAndEnable2fa(e) {
  e.preventDefault();
  const code = document.getElementById('verify2faCode')?.value || '';
  try {
    const res = await apiFetch('/api/auth/2fa/verify', { method: 'POST', body: JSON.stringify({ code }) });
    const data = await res.json();
    if (!res.ok) return showToast(data.error || 'Mã 6 số không đúng');
    currentUser.twoFactorEnabled = true;
    close2faModal();
    loadSecurityOverview();
    showToast('Đã bật xác thực hai lớp thành công!');
  } catch (err) { showToast('Lỗi kết nối máy chủ.'); }
}

async function disable2faNow(e) {
  e.preventDefault();
  const password = document.getElementById('disable2faPass')?.value || '';
  try {
    const res = await apiFetch('/api/auth/2fa/disable', { method: 'POST', body: JSON.stringify({ password }) });
    const data = await res.json();
    if (!res.ok) return showToast(data.error || 'Không thể tắt 2FA');
    currentUser.twoFactorEnabled = false;
    close2faModal();
    loadSecurityOverview();
    showToast('Đã tắt xác thực hai lớp.');
  } catch (err) { showToast('Lỗi kết nối máy chủ.'); }
}

// ── GRAMMAR LAB • VIETJACK THPT (GLOBAL SUCCESS 10-12) ──
const GLAB_TOPICS = [
  {
    title: 'Thì & dòng thời gian',
    shortDesc: 'Xác định thời điểm trước khi chia động từ.',
    level: 'A2–B2',
    formula: 'S + V(s/es) · S + am/is/are + V-ing · S + have/has + V3 · S + had + V3',
    desc: 'Hiện tại đơn diễn tả thói quen; hiện tại tiếp diễn diễn tả việc đang xảy ra hoặc tình huống tạm thời. Hiện tại hoàn thành nối quá khứ với hiện tại. Quá khứ hoàn thành đặt một việc trước một mốc quá khứ khác (Global Success 10-12 • VietJack).',
    signal: 'usually → thói quen; now/at the moment → đang diễn ra; since/for + mốc thời gian → HTHT; by the time + quá khứ → QKHT.',
    questions: [
      { q: 'Hiện tại tiếp diễn (Unit 1 • Lớp 10): Lan usually walks to school, but today she ___ the bus.', opts: ['takes', 'is taking', 'took', 'has taken'], ans: 1, exp: 'Today diễn tả hành động tạm thời khác với thói quen hàng ngày → dùng Hiện tại tiếp diễn (is taking).' },
      { q: 'Quá khứ hoàn thành (Unit 1 • Lớp 12): By the time we arrived at the station, the train ___.', opts: ['left', 'has left', 'had left', 'was leaving'], ans: 2, exp: 'By the time + V2/ed (quá khứ đơn) → mệnh đề chính chia Quá khứ hoàn thành (had + V3).' }
    ]
  },
  {
    title: 'Hòa hợp chủ ngữ – động từ',
    shortDesc: 'Tìm danh từ trung tâm, bỏ qua phần chen giữa.',
    level: 'A2–B2',
    formula: 'N1 + of/with/as well as + N2 + V(theo N1) · Neither A nor B + V(theo B)',
    desc: 'Động từ chia theo chủ ngữ chính. Các cụm như "along with, as well as, together with" không làm thay đổi số ít/số nhiều của chủ ngữ đầu tiên (VietJack Ngữ pháp THPT).',
    signal: 'Each/Every/Either/Neither + N(số ít) → V số ít; The number of + N(số nhiều) → V số ít; A number of + N(số nhiều) → V số nhiều.',
    questions: [
      { q: 'Ngữ pháp THPT: The number of students participating in the green campaign ___ increasing.', opts: ['are', 'is', 'were', 'have been'], ans: 1, exp: '"The number of + N(số nhiều)" luôn đi với động từ chia số ít (is).' },
      { q: 'Ngữ pháp THPT: Neither my classmates nor my teacher ___ satisfied with the test result.', opts: ['was', 'were', 'are', 'have'], ans: 0, exp: 'Cấu trúc Neither A nor B chia động từ theo chủ ngữ B (my teacher → số ít → was).' }
    ]
  },
  {
    title: 'Câu bị động (Passive Voice)',
    shortDesc: 'Đưa người hoặc vật chịu tác động lên đầu câu.',
    level: 'B1–B2',
    formula: 'S + be (chia theo thì) + V3/ed (+ by O) · S + modal + be + V3/ed',
    desc: 'Dùng khi muốn nhấn mạnh hành động hoặc đối tượng chịu tác động hơn là người thực hiện. Rất hay gặp trong bài đọc & viết lại câu Global Success Lớp 10-12.',
    signal: 'by + tác nhân; chủ ngữ là vật không tự thực hiện hành động; cấu trúc bị động kép (It is said that... / S is said to...).',
    questions: [
      { q: 'Unit 2 • Lớp 10 (Your Body & You / Humans & Environment): More trees ___ in our schoolyard next Sunday.', opts: ['will plant', 'will be planted', 'are planting', 'planted'], ans: 1, exp: 'Chủ ngữ "More trees" chịu tác động + "next Sunday" → Bị động thì tương lai đơn (will be planted).' },
      { q: 'Unit 6 • Lớp 11: Heritage sites should ___ carefully for future generations.', opts: ['preserve', 'be preserved', 'preserving', 'be preserving'], ans: 1, exp: 'Bị động với động từ khuyết thiếu: should + be + V3/ed (be preserved).' }
    ]
  },
  {
    title: 'Câu điều kiện (Conditionals)',
    shortDesc: 'Phân biệt điều có thể xảy ra và điều trái thực tế.',
    level: 'B1–B2',
    formula: 'Loại 1: If S + V(HTĐ), S + will V · Loại 2: If S + V2/ed, S + would V · Loại 3: If S + had V3, S + would have V3',
    desc: 'Loại 1 nói về khả năng có thật ở hiện tại/tương lai. Loại 2 giả định trái hiện tại (dùng "were" cho mọi ngôi). Loại 3 giả định trái quá khứ (VietJack Ôn thi THPT QG).',
    signal: 'Unless = If... not; Provided that / As long as (miễn là); Đảo ngữ: Should / Were / Had...',
    questions: [
      { q: 'Ngữ pháp Lớp 11-12: If I ___ you, I would apply for that English scholarship immediately.', opts: ['am', 'was', 'were', 'had been'], ans: 2, exp: 'Câu điều kiện loại 2 diễn tả lời khuyên trái hiện tại → luôn dùng "were" với mọi chủ ngữ.' },
      { q: 'Đảo ngữ điều kiện loại 3: ___ harder last semester, he would have passed the final exam.', opts: ['If he studied', 'Had he studied', 'Were he to study', 'Should he study'], ans: 1, exp: 'Đảo ngữ điều kiện loại 3: Had + S + V3/ed, S + would have + V3/ed.' }
    ]
  },
  {
    title: 'Mệnh đề quan hệ (Relative Clauses)',
    shortDesc: 'Nối ý và thêm thông tin chính xác về danh từ.',
    level: 'B1–B2',
    formula: 'who (người) · which (vật) · whose + N (sở hữu) · where/when/why · that (xác định)',
    desc: 'Mệnh đề xác định không có dấu phẩy (có thể dùng "that"). Mệnh đề không xác định có dấu phẩy (không dùng "that"). Rút gọn dùng V-ing (chủ động) hoặc V3/ed (bị động).',
    signal: 'Dấu phẩy (,) → không dùng "that"; giới từ + whom/which; all/some/most of + whom/which.',
    questions: [
      { q: 'Global Success 11 • Unit 8: Hoi An Ancient Town, ___ attracts millions of tourists, is a UNESCO heritage site.', opts: ['that', 'which', 'where', 'who'], ans: 1, exp: 'Sau dấu phẩy (mệnh đề không xác định) chỉ vật làm chủ ngữ → bắt buộc dùng "which", không dùng "that".' },
      { q: 'Rút gọn MĐQH: The girl ___ next to the window is our class monitor.', opts: ['sits', 'sitting', 'sat', 'to sit'], ans: 1, exp: 'Rút gọn mệnh đề quan hệ mang nghĩa chủ động (who is sitting) → dùng V-ing (sitting).' }
    ]
  },
  {
    title: 'Câu tường thuật (Reported Speech)',
    shortDesc: 'Đổi góc nhìn, lùi thì và trật tự câu hỏi.',
    level: 'B1–B2',
    formula: 'S + said/told + (O) + (that) S + V(lùi 1 thì) · asked + (O) + if/whether/Wh- + S + V',
    desc: 'Khi động từ tường thuật ở quá khứ (said, told, asked), cần lùi thì (HTĐ→QKĐ, HTHT→QKHT, will→would), đổi đại từ và trạng từ thời gian/nơi chốn (today→that day, here→there).',
    signal: 'said to O → told O; asked if/whether; advised/promised/warned + O + (not) to V.',
    questions: [
      { q: 'Global Success 10 • Unit 9: Nam asked me if I ___ the environmental project the next day.', opts: ['will join', 'would join', 'joined', 'have joined'], ans: 1, exp: 'Câu tường thuật lùi thì: tomorrow → the next day; will → would join.' },
      { q: 'Tường thuật đặc biệt: The teacher reminded the students ___ their homework before Friday.', opts: ['submit', 'submitting', 'to submit', 'submitted'], ans: 2, exp: 'Cấu trúc remind + O + to V (nhắc nhở ai làm gì).' }
    ]
  },
  {
    title: 'V-ing hay to V? (Gerunds & Infinitives)',
    shortDesc: 'Học mẫu đi cùng động từ và giới từ.',
    level: 'A2–B2',
    formula: 'avoid/enjoy/mind/suggest + V-ing · decide/hope/manage/plan + to V · remember/stop/try + V-ing / to V',
    desc: 'Một số động từ chỉ đi với V-ing (thói quen/đã xảy ra) hoặc to V (mục đích/tương lai). Lưu ý nhóm động từ đổi nghĩa như remember, forget, regret, stop, try (VietJack Lớp 10-12).',
    signal: 'Sau giới từ (in, on, at, about, of, without...) và cụm "look forward to, be used to" luôn dùng V-ing.',
    questions: [
      { q: 'Global Success 11 • Unit 1: Teenagers should avoid ___ too much fast food late at night.', opts: ['eat', 'to eat', 'eating', 'eaten'], ans: 2, exp: 'Động từ "avoid" luôn đi kèm danh động từ (V-ing → eating).' },
      { q: 'Phân biệt nghĩa: Please remember ___ off the lights before you leave the classroom.', opts: ['turn', 'turning', 'to turn', 'turned'], ans: 2, exp: 'remember + to V: nhớ phải làm việc gì đó (chưa làm).' }
    ]
  },
  {
    title: 'Mạo từ a · an · the & Ø',
    shortDesc: 'Xác định danh từ mới, đã biết hoặc khái niệm chung.',
    level: 'A1–B1',
    formula: 'a/an + N(đếm được số ít, chưa xác định) · the + N(đã xác định/duy nhất/so sánh nhất)',
    desc: 'Dùng "an" trước âm nguyên âm (/æ/, /e/, /ɪ/, /ɒ/, /ʌ/, ví dụ: an hour, an honest person). Dùng "the" với nhạc cụ, so sánh nhất, tên quốc gia số nhiều (the USA) và danh từ nhắc lại lần 2.',
    signal: 'play the piano; in the morning; the + adj (chỉ nhóm người); Ø trước bữa ăn/môn học/thể thao.',
    questions: [
      { q: 'Ôn thi THPT QG: She is ___ honest volunteer who always helps elderly people in her town.', opts: ['a', 'an', 'the', 'Ø'], ans: 1, exp: '"honest" bắt đầu bằng âm câm /h/, đọc là /ˈɒnɪst/ (nguyên âm) → dùng "an".' },
      { q: 'Cụm cố định: My younger brother is learning to play ___ guitar in his free time.', opts: ['a', 'an', 'the', 'Ø'], ans: 2, exp: 'Trước tên nhạc cụ khi đi với động từ "play" luôn dùng mạo từ "the" (play the guitar).' }
    ]
  }
];

let activeGlabIdx = 0;

function renderGrammarLabSidebar() {
  const list = document.getElementById('glabTopicList');
  if (!list) return;
  list.innerHTML = GLAB_TOPICS.map((t, i) => `
    <div class="glab-topic-item ${i === activeGlabIdx ? 'active' : ''}" onclick="selectGlabTopic(${i})">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
        <div>
          <div class="glab-topic-title">${t.title}</div>
          <div class="glab-topic-sub">${t.shortDesc}</div>
        </div>
        <span class="glab-level">${t.level}</span>
      </div>
    </div>
  `).join('');
}

function selectGlabTopic(idx) {
  activeGlabIdx = idx;
  renderGrammarLabSidebar();
  const t = GLAB_TOPICS[idx];
  if (!t) return;
  const titleEl = document.getElementById('glabTopicTitle');
  const levelEl = document.getElementById('glabLevelBadge');
  const formulaEl = document.getElementById('glabFormulaBox');
  const descEl = document.getElementById('glabDescBox');
  const sigEl = document.getElementById('glabSignalBox');
  const qPanel = document.getElementById('glabQuestionPanel');
  if (titleEl) titleEl.textContent = t.title;
  if (levelEl) levelEl.textContent = t.level;
  if (formulaEl) formulaEl.textContent = t.formula;
  if (descEl) descEl.textContent = t.desc;
  if (sigEl) sigEl.innerHTML = `✨ <b>Dấu hiệu cần nhớ:</b> ${t.signal}`;
  if (qPanel) {
    qPanel.innerHTML = t.questions.map((item, qIdx) => `
      <div style="padding-bottom:14px;border-bottom:1px dashed var(--border);margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-size:12px;font-weight:700;color:var(--primary);">Luyện chủ điểm • Câu ${qIdx + 1}/${t.questions.length}</span>
          <span style="font-size:11px;color:var(--text3);">VietJack THPT</span>
        </div>
        <div style="font-size:15px;font-weight:700;color:var(--text);margin-bottom:10px;line-height:1.5;">${item.q}</div>
        <div class="glab-opt-grid">
          ${item.opts.map((opt, oIdx) => `
            <button type="button" class="glab-opt-btn" onclick="answerGlabQuestion(${idx}, ${qIdx}, ${oIdx}, this)">
              <span class="glab-opt-key">${String.fromCharCode(65 + oIdx)}</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>
        <div id="glab-exp-${idx}-${qIdx}" style="display:none;margin-top:8px;padding:10px 12px;border-radius:10px;font-size:12.5px;line-height:1.5;"></div>
      </div>
    `).join('');
  }
}

function answerGlabQuestion(topicIdx, qIdx, optIdx, btn) {
  const t = GLAB_TOPICS[topicIdx];
  const item = t?.questions[qIdx];
  if (!item) return;
  const parent = btn.closest('.glab-opt-grid');
  const buttons = parent ? Array.from(parent.querySelectorAll('.glab-opt-btn')) : [];
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === item.ans) b.classList.add('correct');
  });
  const expEl = document.getElementById(`glab-exp-${topicIdx}-${qIdx}`);
  if (optIdx === item.ans) {
    if (typeof awardXp === 'function') awardXp(10);
    if (expEl) {
      expEl.style.display = 'block';
      expEl.style.background = 'rgba(16,185,129,0.12)';
      expEl.style.color = '#065f46';
      expEl.innerHTML = `✅ <b>Chính xác (+10 XP):</b> ${item.exp}`;
    }
  } else {
    btn.classList.add('wrong');
    if (expEl) {
      expEl.style.display = 'block';
      expEl.style.background = 'rgba(239,68,68,0.12)';
      expEl.style.color = '#991b1b';
      expEl.innerHTML = `❌ <b>Chưa đúng:</b> Đáp án đúng là <b>${String.fromCharCode(65 + item.ans)}. ${item.opts[item.ans]}</b>. ${item.exp}`;
    }
  }
}

function setGlabMode(mode) {
  document.querySelectorAll('.glab-mode-tile').forEach((el, idx) => {
    const map = ['practice', 'boss', 'build', 'error', 'transform', 'flash'];
    el.classList.toggle('active', map[idx] === mode);
  });
  if (mode === 'error') {
    const target = document.getElementById('grammarQuizBox');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Đã chuyển tới bài tập Săn lỗi sai & Trắc nghiệm VietJack!');
  } else if (mode === 'transform') {
    const target = document.getElementById('sentenceTransformBox');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Đã chuyển tới phần Biến đổi câu (Sentence Transformation)!');
  } else if (mode === 'boss') {
    if (typeof switchTab === 'function') switchTab('tab-arena');
    showToast('Sẵn sàng vào Đấu trường Đánh bại Boss ngữ pháp!');
  } else {
    const panel = document.getElementById('glabQuestionPanel');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// ── REAL ENGLISH SKILL CARDS (VIETJACK GLOBAL SUCCESS 10-12) ──
const VJ_SKILL_CARDS = [
  {
    id: 'vj-10-u1',
    topic: 'thpt',
    bannerClass: 'vj-pastel-purple',
    cat: 'GIA ĐÌNH & CUỘC SỐNG • LỚP 10',
    level: 'B1',
    time: '9 phút',
    title: 'Family Life & Shared Responsibilities',
    desc: 'Bài đọc Global Success 10 (Unit 1): Phân chia việc nhà giúp gắn kết gia đình và rèn luyện kỹ năng sống tự lập.',
    qCount: 5,
    passage: 'In many modern Vietnamese families, household chores are no longer the sole responsibility of mothers. According to VietJack Global Success Unit 1, when parents and children share daily tasks such as cooking, doing the laundry, and tidying up, family bonds become much stronger. Teenagers who help at home also develop gratitude, time-management skills, and a deep sense of responsibility.'
  },
  {
    id: 'vj-11-u2',
    topic: 'thpt',
    bannerClass: 'vj-pastel-mint',
    cat: 'KHOẢNG CÁCH THẾ HỆ • LỚP 11',
    level: 'B1',
    time: '9 phút',
    title: 'Bridging the Generation Gap',
    desc: 'Bài đọc Global Success 11 (Unit 2): Hiểu sự khác biệt về quan điểm sống, công nghệ và cách lắng nghe giữa hai thế hệ.',
    qCount: 5,
    passage: 'The generation gap often appears when parents and teenagers hold different views on career choices, fashion, and screen time. However, open communication can bridge this gap. When parents listen with empathy and teenagers explain their perspectives respectfully, both sides learn to appreciate each other.'
  },
  {
    id: 'vj-12-u3',
    topic: 'thpt',
    bannerClass: 'vj-pastel-amber',
    cat: 'MÔI TRƯỜNG & SỐNG XANH • LỚP 12',
    level: 'B2',
    time: '10 phút',
    title: 'Green Living at School',
    desc: 'Bài đọc Global Success 12 (Unit 3): Các sáng kiến giảm rác thải nhựa, tái chế và tiết kiệm năng lượng trong trường THPT.',
    qCount: 5,
    passage: 'Many high schools across Vietnam have launched Green Living campaigns inspired by Global Success 12 Unit 3. Students bring reusable water bottles, sort plastic waste into labeled bins, and turn off classroom lights before leaving. Small daily habits gradually create a cleaner, healthier learning environment for everyone.'
  },
  {
    id: 'vj-11-u3',
    topic: 'thpt',
    bannerClass: 'vj-pastel-sky',
    cat: 'CÔNG NGHỆ & ĐÔ THỊ THÔNG MINH',
    level: 'B2',
    time: '10 phút',
    title: 'Cities of the Future',
    desc: 'Bài đọc Global Success 11 (Unit 3): Thành phố thông minh ứng dụng cảm biến giao thông, năng lượng sạch và không gian xanh.',
    qCount: 5,
    passage: 'Future cities will rely heavily on smart infrastructure and renewable energy. Sensors will monitor air quality and adjust traffic lights in real time to reduce congestion. Rooftop gardens and electric public transport will make urban areas cleaner and more sustainable for residents.'
  },
  {
    id: 'vj-12-u6',
    topic: 'thpt',
    bannerClass: 'vj-pastel-purple',
    cat: 'TRÍ TUỆ NHÂN TẠO • LỚP 12',
    level: 'B2',
    time: '10 phút',
    title: 'Artificial Intelligence in Daily Study',
    desc: 'Bài đọc Global Success 12 (Unit 6): Cách học sinh THPT sử dụng công cụ AI để luyện phát âm và tra cứu từ vựng hiệu quả.',
    qCount: 5,
    passage: 'Artificial Intelligence is transforming how high school students learn English. Smart apps can analyze pronunciation mistakes instantly and suggest personalized vocabulary exercises. Still, teachers remind learners that AI is a supportive tool, not a replacement for critical thinking and real conversation.'
  },
  {
    id: 'vj-10-u6',
    topic: 'thpt',
    bannerClass: 'vj-pastel-mint',
    cat: 'BÌNH ĐẲNG GIỚI & NGHỀ NGHIỆP',
    level: 'B1',
    time: '9 phút',
    title: 'Equal Opportunities for Everyone',
    desc: 'Bài đọc Global Success 10 (Unit 6): Khẳng định vai trò của cả nam và nữ trong khoa học, giáo dục và lãnh đạo cộng đồng.',
    qCount: 5,
    passage: 'Gender equality means that men and women receive the same respect, education, and career opportunities. Today, more women are leading technology startups and scientific research, while men actively participate in childcare and education. Equality benefits the entire society.'
  },
  {
    id: 'ta123-comm-1',
    topic: 'giao-tiep',
    bannerClass: 'vj-pastel-amber',
    cat: 'GIAO TIẾP THỰC TẾ • ĐỜI SỐNG',
    level: 'A2',
    time: '7 phút',
    title: 'At the Restaurant & Ordering Food',
    desc: 'Hội thoại song ngữ Anh – Việt (mô phỏng Tiếng Anh 123): Cách đặt bàn, gọi món lịch sự và thanh toán tự nhiên.',
    qCount: 5,
    passage: 'Waiter: Good evening! Do you have a reservation? Customer: Yes, a table for two under the name Minh. Waiter: Right this way, please. Here is the menu. Would you like to start with something to drink? Customer: Could we have two glasses of iced lemon tea, please? Also, what is today’s special?'
  },
  {
    id: 'ta123-comm-2',
    topic: 'giao-tiep',
    bannerClass: 'vj-pastel-sky',
    cat: 'GIAO TIẾP CÔNG SỞ • PHỎNG VẤN',
    level: 'B1',
    time: '8 phút',
    title: 'Job Interview & Workplace Small Talk',
    desc: 'Mẫu câu phỏng vấn xin việc, giới thiệu điểm mạnh bản thân và trao đổi lịch sự trong môi trường công sở quốc tế.',
    qCount: 5,
    passage: 'Interviewer: Thank you for coming in today. Could you tell me a little about your strengths? Candidate: Certainly. I am well-organized and enjoy collaborating with teammates to solve problems on time. In my previous project, I coordinated a five-person team and delivered our report ahead of schedule.'
  },
  {
    id: 'ta123-voa-1',
    topic: 'nghe-voa',
    bannerClass: 'vj-pastel-purple',
    cat: 'BẢN TIN VOA / BBC • NGHE & ĐỌC',
    level: 'B2',
    time: '10 phút',
    title: 'VOA News: Solar Power & Youth Innovation',
    desc: 'Luyện nghe & đọc hiểu bản tin tiếng Anh chuẩn VOA/BBC: Năng lượng mặt trời và sáng kiến xanh của giới trẻ toàn cầu.',
    qCount: 5,
    passage: 'Clean energy researchers report that solar panel costs have dropped by over 80 percent in the past decade. Around the world, student-led engineering clubs are designing portable solar chargers for rural schools, proving that practical science can improve daily life in remote communities.'
  },
  {
    id: 'ta123-bbc-2',
    topic: 'nghe-voa',
    bannerClass: 'vj-pastel-mint',
    cat: 'BẢN TIN VOA / BBC • CÔNG NGHỆ',
    level: 'B2',
    time: '10 phút',
    title: 'BBC Learning: How Sleep Boosts Memory',
    desc: 'Bản tin khoa học thường thức: Tại sao ngủ đủ giấc giúp não bộ củng cố từ vựng tiếng Anh hiệu quả hơn học thức khuya.',
    qCount: 5,
    passage: 'Neuroscientists confirm that deep sleep plays a crucial role in memory consolidation. When learners review new vocabulary for fifteen minutes before bedtime and get seven to eight hours of rest, the brain transfers short-term notes into long-term memory much more reliably.'
  },
  {
    id: 'ta123-ipa-1',
    topic: 'phat-am',
    bannerClass: 'vj-pastel-amber',
    cat: 'PHÁT ÂM IPA • ÂM ĐUÔI & NỐI ÂM',
    level: 'A2',
    time: '8 phút',
    title: 'Mastering -ed / -s Endings & Linking Sounds',
    desc: 'Quy tắc phát âm chuẩn Mỹ: Phân biệt /t/, /d/, /ɪd/ và kỹ thuật nối âm (linking) giúp nói tiếng Anh trôi chảy.',
    qCount: 5,
    passage: 'Clear pronunciation begins with final consonants and linking sounds. Pronounce -ed as /ɪd/ after /t/ or /d/ (wanted, needed), as /t/ after voiceless sounds (worked, washed), and as /d/ after voiced sounds (played, cleaned). When a word ends in a consonant and the next begins with a vowel, link them smoothly: "turn it off" sounds like "tur-ni-toff".'
  },
  {
    id: 'ta123-ipa-2',
    topic: 'phat-am',
    bannerClass: 'vj-pastel-sky',
    cat: 'PHÁT ÂM IPA • TRỌNG ÂM TỪ',
    level: 'B1',
    time: '8 phút',
    title: 'Word Stress Patterns for High School Exams',
    desc: 'Mẹo đánh trọng âm chuẩn xác cho đề thi THPT: Đuôi -tion, -ic, -ical, -ity và danh từ – động từ 2 âm tiết.',
    qCount: 5,
    passage: 'English word stress follows reliable patterns that help both speaking and exam accuracy. Words ending in -tion, -sion, -ic, or -ity carry primary stress on the syllable immediately before the suffix, such as edu-CA-tion, eco-NO-mic, and a-BI-li-ty. Two-syllable nouns usually stress the first syllable (PRE-sent), while two-syllable verbs often stress the second (pre-SENT).'
  }
];

function renderVjSkillCards() {
  const grid = document.getElementById('vjSkillCardsGrid');
  if (!grid) return;
  grid.innerHTML = VJ_SKILL_CARDS.map((card, i) => `
    <div class="vj-skill-card">
      <div class="vj-skill-banner ${card.bannerClass}">
        <span style="font-size:18px;">📖</span>
        <div class="vj-skill-cat">${card.cat}</div>
      </div>
      <div class="vj-skill-body">
        <div class="vj-skill-meta">
          <span class="vj-lvl-pill">${card.level}</span>
          <span>⏱ ${card.time}</span>
        </div>
        <h3 class="vj-skill-title">${card.title}</h3>
        <p class="vj-skill-desc">${card.desc}</p>
        <div class="vj-skill-foot">
          <span style="font-size:12px;color:var(--text3);">${card.qCount} câu hỏi • VietJack</span>
          <button type="button" class="btn btn-outline btn-sm" onclick="openVjSkillReader(${i})">Đọc bài</button>
        </div>
      </div>
    </div>
  `).join('');
}

function openVjSkillReader(idx) {
  const card = VJ_SKILL_CARDS[idx];
  if (!card) return;
  const sourceMap = {
    'thpt': 'VietJack (Global Success 10–12) • Cambridge',
    'giao-tiep': 'Tiếng Anh 123 • British Council',
    'nghe-voa': 'VOA Learning English • BBC Learning',
    'phat-am': 'Cambridge Dictionary • Oxford Learner\'s'
  };
  const source = card.source || sourceMap[card.topic] || 'Cambridge English • VietJack';
  const paragraphs = card.paragraphs || [
    '<strong>A.</strong> ' + card.passage,
    '<strong>B.</strong> According to ' + source + ', learners who combine reading in context with active recall and pronunciation practice improve comprehension and retention twice as fast.'
  ];
  const viTranslations = card.viTranslations || [
    'A. ' + card.desc,
    'B. Theo nguồn ' + source + ', người học kết hợp đọc hiểu theo ngữ cảnh, chủ động ôn tập và luyện phát âm sẽ nhớ lâu gấp đôi.'
  ];
  const questions = card.questions || [
    { q: '1. What is the main focus of "' + card.title + '"?', opts: ['Memorizing random grammar formulas', 'Practical English comprehension and vocabulary in context', 'Writing computer code in English', 'Skipping listening practice'], ans: 1, exp: 'Bài đọc tập trung vào hiểu ngữ cảnh và từ vựng thực tế.' },
    { q: '2. According to paragraph B, what helps learners retain knowledge twice as fast?', opts: ['Active recall with context and pronunciation', 'Studying once a month', 'Translating word-by-word without audio', 'Avoiding speaking exercises'], ans: 0, exp: 'Đoạn B nêu rõ việc kết hợp đọc ngữ cảnh, chủ động ôn tập và luyện phát âm.' },
    { q: '3. The material "' + card.title + '" is designed for level ' + card.level + ' learners.', ans: 'TRUE', exp: 'Thẻ bài học được gắn chuẩn trình độ ' + card.level + '.' },
    { q: '4. Only paid VIP accounts are allowed to practice this topic on HQMT English Hub.', ans: 'FALSE', exp: 'Tất cả bài học trên HQMT English Hub đều miễn phí 100%, không phân biệt VIP.' },
    { q: '5. The passage mentions the exact year the website was founded.', ans: 'NOT GIVEN', exp: 'Đoạn văn không đề cập đến năm thành lập.' }
  ];
  if (typeof openReadingStudioModal === 'function') {
    openReadingStudioModal({
      id: card.id,
      title: card.title,
      level: card.level,
      source,
      category: card.cat,
      paragraphs,
      viTranslations,
      questions
    });
  } else {
    showToast(`Đang mở bài đọc: ${card.title}`);
  }
}

// ── ARENA ROOM PIN & DUEL HANDLER ──
function createOrJoinArenaRoom() {
  const pinInput = document.getElementById('arenaPinInput');
  const pin = pinInput ? pinInput.value.trim() : '';
  if (pin && /^\d{6}$/.test(pin)) {
    showToast(`Đã tham gia phòng đấu mã PIN #${pin}! Bắt đầu trận đấu.`);
  } else {
    const newPin = Math.floor(100000 + Math.random() * 900000);
    if (pinInput) pinInput.value = String(newPin);
    showToast(`Đã tạo phòng đấu mới! Mã PIN của bạn: #${newPin}`);
  }
  if (typeof startAnimeBattle === 'function') {
    startAnimeBattle();
  }
}

let activePracticeTopic = 'all';
function filterPracticeTopics(topic, btn) {
  activePracticeTopic = topic || 'all';
  document.querySelectorAll('.ptopic-btn').forEach(b => {
    b.className = 'ptopic-btn px-3.5 py-1.5 rounded-full text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:border-emerald-400 whitespace-nowrap';
  });
  if (btn) {
    btn.className = 'ptopic-btn px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#0D7A5F] text-white whitespace-nowrap';
  }
  renderPracticeReadingGrid(activePracticeTopic);
}

function renderPracticeReadingGrid(filterTopic = activePracticeTopic) {
  const grid = document.getElementById('practiceReadingGrid');
  if (!grid) return;
  const items = VJ_SKILL_CARDS
    .map((card, idx) => ({ card, idx }))
    .filter(({ card }) => !filterTopic || filterTopic === 'all' || card.topic === filterTopic);
  const sourceShort = {
    'thpt': 'VietJack • THPT',
    'giao-tiep': 'Tiếng Anh 123 • BC',
    'nghe-voa': 'VOA / BBC News',
    'phat-am': 'Cambridge • Oxford'
  };
  grid.innerHTML = items.map(({ card, idx }) => `
    <div onclick="openVjSkillReader(${idx})" class="bg-white rounded-2xl border border-slate-200 p-5 hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-4">
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-1.5">
          <span class="px-2.5 py-0.5 rounded-md bg-emerald-50 text-[#0D7A5F] text-xs font-bold">${card.level}</span>
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate max-w-[165px]">${sourceShort[card.topic] || 'Cambridge'}</span>
        </div>
        <span class="text-emerald-700 text-base">📖</span>
      </div>
      <div>
        <h4 class="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">${card.title}</h4>
        <p class="text-xs text-slate-500 mt-2">${card.qCount} câu · Bài đọc &amp; giải thích • Miễn phí</p>
      </div>
    </div>
  `).join('');
}

setTimeout(() => dismissIntroLoader(false), 2400);
renderGrammarLabSidebar();
selectGlabTopic(0);
renderVjSkillCards();
renderPracticeReadingGrid();
init();
