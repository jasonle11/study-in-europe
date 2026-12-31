const COUNTRY_META = {
  BE: { name: 'Bỉ', flag: '🇧🇪', badgeClass: 'badge-be' },
  NL: { name: 'Hà Lan', flag: '🇳🇱', badgeClass: 'badge-nl' },
  DE: { name: 'Đức', flag: '🇩🇪', badgeClass: 'badge-de' },
  FR: { name: 'Pháp', flag: '🇫🇷', badgeClass: 'badge-fr' },
  SE: { name: 'Thụy Điển', flag: '🇸🇪', badgeClass: 'badge-se' }
};

const PROGRAMS = [
  // --- BELGIUM (9 programs) ---
  {
    id: 'be-kul-mbe', country: 'BE', univ: 'KU Leuven', city: 'Leuven',
    name: 'Master of Business Engineering (MBE)', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 11889, tuitionLabel: '€11,889/năm (Non-EEA 2027–2028; EEA €1,229.70/năm)',
    gmatStatus: 'required', gmatLabel: 'GMAT Focus ≥ 585 (Q ≥ 81)',
    gmatDetail: 'Bắt buộc GMAT Focus ≥ 585 & Quant ≥ 81 (hoặc GRE ≥ 165 Q / 154 V; bản 10th cũ: 620 / Q ≥ 49). Miễn nếu bằng đại học liên quan thuộc Top 200 THE/QS hoặc bằng từ Bỉ.',
    english: 'IELTS Academic 7.0 (các band ≥ 6.5)',
    prereq: '≥36 ECTS Kinh tế/KD, ≥45 ECTS Định lượng/KHTN, ≥6 ECTS ICT/lập trình + Course Descriptions.',
    lor: 'Không bắt buộc ở yêu cầu cơ bản (riêng học bổng Science@Leuven có yêu cầu).',
    deadline: '2027-05-01', deadlineLabel: '01/05/2027',
    scholarship: 'Master Mind (kèm hồ sơ nhập học): 15/01/2027',
    url: 'https://www.kuleuven.be/programmes/master-business-engineering'
  },
  {
    id: 'be-kul-mbis', country: 'BE', univ: 'KU Leuven', city: 'Leuven',
    name: 'Master of Business & Information Systems Engineering (MBIS)', field: 'Info Systems',
    bgType: 'biz_tech', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 11889, tuitionLabel: '€11,889/năm (Non-EEA 2027–2028; EEA €1,229.70/năm)',
    gmatStatus: 'required', gmatLabel: 'GMAT Focus ≥ 585 (Q ≥ 81)',
    gmatDetail: 'Bắt buộc GMAT Focus ≥ 585 & Quant ≥ 81 (hoặc GRE ≥ 165 Q / 154 V; bản 10th cũ: 620 / Q ≥ 49). Miễn nếu thuộc Top 200 THE/QS hoặc bằng từ Bỉ.',
    english: 'IELTS Academic 7.0 (các band ≥ 6.5)',
    prereq: '36 ECTS Kinh tế/KD, 24 ECTS Định lượng/KHTN, 27 ECTS Hệ thống thông tin/lập trình.',
    lor: 'Không bắt buộc ở yêu cầu cơ bản.',
    deadline: '2027-05-01', deadlineLabel: '01/05/2027',
    scholarship: 'Master Mind: 15/01/2027',
    url: 'https://www.kuleuven.be/programmes/master-business-information-systems-engineering'
  },
  {
    id: 'be-kul-mim', country: 'BE', univ: 'KU Leuven', city: 'Leuven / Brussels',
    name: 'Master of Information Management (MIM)', field: 'Info Systems',
    bgType: 'biz_tech', duration: 1, durationLabel: '1 năm (60 ECTS)',
    tuition: 11889, tuitionLabel: '€11,889/năm (Non-EEA 2027–2028; EEA €1,229.70/năm)',
    gmatStatus: 'required', gmatLabel: 'GMAT Focus ≥ 585 (Q ≥ 80)',
    gmatDetail: 'Bắt buộc GMAT Focus ≥ 585 & Quant ≥ 80 (hoặc GRE ≥ 162 Q / 154 V; bản 10th cũ: 620 / Q ≥ 48). Miễn nếu thuộc Top 200 THE/QS.',
    english: 'IELTS Academic 7.0 (các band ≥ 6.5)',
    prereq: 'Bằng cử nhân Kinh tế/Kinh doanh/CNTT + Course Descriptions.',
    lor: 'Không bắt buộc ở yêu cầu cơ bản.',
    deadline: '2027-05-01', deadlineLabel: '01/05/2027',
    scholarship: 'Master Mind: 15/01/2027',
    url: 'https://www.kuleuven.be/programmes/master-information-management'
  },
  {
    id: 'be-ugent-be', country: 'BE', univ: 'Ghent University (UGent)', city: 'Ghent',
    name: 'MSc Business Engineering – Data Analytics', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 12558, tuitionLabel: '€12,557.70/năm (Non-EEA 2027–28, 60 ECTS)',
    gmatStatus: 'required', gmatLabel: 'Bắt buộc GMAT hoặc GRE',
    gmatDetail: 'Khoa yêu cầu mọi sinh viên quốc tế thi GMAT hoặc GRE. Mốc tham khảo Focus ≥ 565 (Quant ≥ 81) hoặc GRE 162 Q / 152 V chưa xác nhận được trên trang chính thức. Học phí EEA €1,229.70/năm.',
    english: 'Trình độ B2 tiếng Anh',
    prereq: 'Cử nhân Kinh tế/Kinh doanh/Kỹ thuật có nền tảng Toán, Thống kê & Data Analytics.',
    lor: 'Không bắt buộc ở hồ sơ tự túc.',
    deadline: '2027-03-31', deadlineLabel: '31/03/2027 (nếu cần visa)',
    scholarship: 'Master Mind: cần có thư mời học (LoA) trước 01/03/2027',
    url: 'https://studiekiezer.ugent.be/2027/master-of-science-in-business-engineering-data-analytics-en/starten'
  },
  {
    id: 'be-uantwerp-dbe', country: 'BE', univ: 'University of Antwerp', city: 'Antwerp',
    name: 'MSc Digital Business Engineering', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 7800, tuitionLabel: '€7,800/năm (Non-EEA 2027–28)',
    gmatStatus: 'required', gmatLabel: 'Bắt buộc, trừ khi được miễn',
    gmatDetail: 'GMAT Focus ≥ 565 (Quant ≥ 81) hoặc GRE 162 Q / 152 V. Miễn nếu bằng (business) economics từ đại học Bỉ, trường top 400 THE/QS, trường đối tác trao đổi, hoặc trường có AACSB/EFMD/EQUIS.',
    english: 'IELTS Academic 6.5 (mỗi band ≥ 6.0)',
    prereq: 'Bằng đại học liên quan + thư động lực + kiểm tra nền tảng định lượng/CNTT.',
    lor: 'Không bắt buộc (riêng học bổng Master Mind tại UAntwerp cũng ghi rõ không cần).',
    deadline: '2027-02-28', deadlineLabel: '28/02/2027 (bản cứng 31/05)',
    scholarship: 'Master Mind: 01/02/2027 (cổng mở 04/11/2026)',
    url: 'https://www.uantwerpen.be/en/study/programmes/all-programmes/digital-business-engineering/'
  },
  {
    id: 'be-vub-be', country: 'BE', univ: 'VUB (Vrije Universiteit Brussel)', city: 'Brussels',
    name: 'MSc Business Engineering: Business & Technology', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 6300, tuitionLabel: '€6,300/năm (Non-EEA 2027–28: €1,500 + €80/ECTS)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Chủ yếu xét bảng điểm, tín chỉ Kinh tế/Kỹ thuật và thư động lực.',
    english: 'IELTS / TOEFL B2–C1',
    prereq: 'Bằng đại học Business Engineering / Kinh tế - Công nghệ.',
    lor: 'Có thể yêu cầu bổ sung 2 thư giới thiệu (Letter of recommendation 1 & 2).',
    deadline: '2027-03-31', deadlineLabel: '31/03/2027 (mở 15/11/2026)',
    scholarship: 'Master Mind theo lịch VUB (khai giảng 13/09/2027)',
    url: 'https://www.vub.be/en/studying-vub'
  },
  {
    id: 'be-uhasselt-sds', country: 'BE', univ: 'Hasselt University', city: 'Hasselt',
    name: 'MSc Statistics and Data Science', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 4057, tuitionLabel: '€4,057/năm (Non-EEA 2027–28)',
    gmatStatus: 'optional', gmatLabel: 'Khuyến khích GRE General',
    gmatDetail: 'Khuyến khích nộp GRE General Test (không đặt điểm sàn).',
    english: 'IELTS 6.5 / nhận Duolingo ≥ 120',
    prereq: 'Bắt buộc Course Descriptions tiếng Anh cho mọi môn Toán, Thống kê, định lượng.',
    lor: 'Không bắt buộc cho admission thường (VLIR-UOS yêu cầu 2 thư).',
    deadline: '2027-04-01', deadlineLabel: '01/04/2027 (xác thực +1 tuần)',
    scholarship: 'Master Mind: 15/03/2027 (nên nộp admission trước 01/02)',
    url: 'https://www.uhasselt.be/en/study/programmes/master-of-statistics-and-data-science'
  },
  {
    id: 'be-ulb-ds', country: 'BE', univ: 'ULB / UCLouvain / UNamur', city: 'Brussels / Wallonia',
    name: 'MSc / Specialized Master in Data Science', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '1–2 năm (60–120 ECTS)',
    tuition: 5369, tuitionLabel: '€5,369/năm (ULB, ngoài EU: €1,194 + €4,175)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Mức €5,369 áp dụng cho nước ngoài EU không thuộc danh sách miễn của ARES (nước được miễn: €1,194); chưa xác nhận Việt Nam có trong danh sách hay không. ULB Specialized Master in Data Science, Big Data (1 năm) bắt buộc đã có bằng Thạc sĩ.',
    english: 'B2–C1 tiếng Anh',
    prereq: 'Lưu ý: UCLouvain thu lệ phí xét duyệt ~€200 (trừ vào học phí nếu đậu).',
    lor: 'Không bắt buộc cứng (ULB cho phép nộp tùy chọn 0–3 thư).',
    deadline: '2027-03-31', deadlineLabel: '31/03/2027 (ULB, mở 16/02)',
    scholarship: 'ARES 2027–2028 đã đóng 18/09/2026 (đợt mới mở T8/2027)',
    url: 'https://www.ulb.be/en/programme/ms-bgda'
  },
  {
    id: 'be-kul-mafe', country: 'BE', univ: 'KU Leuven', city: 'Leuven',
    name: 'Master of Actuarial and Financial Engineering', field: 'Financial Engineering',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 11889, tuitionLabel: '€11,889/năm (Non-EEA 2027–2028; EEA €1,229.70/năm)',
    gmatStatus: 'required', gmatLabel: 'GMAT Focus ≥ 585 (Q ≥ 81)',
    gmatDetail: 'Bắt buộc GMAT Focus ≥ 585 & Quant ≥ 81 (hoặc GRE ≥ 165 Q / 154 V; bản 10th cũ: 620 / Q ≥ 49). Miễn nếu có bằng liên quan từ trường Top 200 THE/QS hoặc bằng cử nhân/thạc sĩ từ Bỉ. Phải nộp điểm thi trước hạn nộp hồ sơ.',
    english: 'IELTS Academic 7.0 (các band ≥ 6.5) / TOEFL iBT 94',
    prereq: 'Nền tảng vững về Toán, Xác suất & Thống kê; kiến thức cơ bản về Kinh tế và ICT + Course Descriptions. Thiếu Kinh tế có thể học chương trình dự bị.',
    lor: 'Trang ngành không nêu; kiểm tra danh sách giấy tờ chung của KU Leuven.',
    deadline: '2027-05-01', deadlineLabel: '01/05/2027',
    scholarship: 'Xem trang học bổng của KU Leuven',
    url: 'https://onderwijsaanbod.kuleuven.be/opleidingen/e/SC_54295020/toelatingsvoorwaarden?tabs=2027'
  },

  // --- NETHERLANDS (8 programs) ---
  {
    id: 'nl-tudelft-dsait', country: 'NL', univ: 'TU Delft', city: 'Delft',
    name: 'MSc Data Science & AI Technology (DSAIT)', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 26479, tuitionLabel: '€26,479/năm (2027–28)',
    gmatStatus: 'required', gmatLabel: 'Bắt buộc GRE General',
    gmatDetail: 'Bắt buộc GRE revised General Test (không công bố điểm sàn cứng trong trích lục).',
    english: 'IELTS 7.0 (band ≥ 6.5) / TOEFL 100 (cũ) hoặc 5.0 (mới); không Duolingo',
    prereq: 'BSc CS (≥120 ECTS CS, ≥15 ECTS Toán/Xác suất & Software Dev); CGPA ≥75%; thư động lực 1,000–1,500 từ + 2–3 ý tưởng luận văn.',
    lor: 'Cần cho học bổng; kiểm tra biểu mẫu trực tuyến cho hồ sơ thường.',
    deadline: '2027-01-15', deadlineLabel: '15/01/2027 (Sắp đóng!)',
    scholarship: 'Justus & Louise van Effen: ĐÃ ĐÓNG 01/12/2026',
    url: 'https://www.tudelft.nl/onderwijs/opleidingen/masters/dsait/msc-data-science-and-artificial-intelligence-technology/admission-and-application/non-eu-efta-applicants-with-an-international-bachelor-degree'
  },
  {
    id: 'nl-tue-dsai', country: 'NL', univ: 'TU/e Eindhoven', city: 'Eindhoven',
    name: 'MSc Data Science & Artificial Intelligence (DS&AI)', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 22400, tuitionLabel: '€22,400/năm (2027–28)',
    gmatStatus: 'none', gmatLabel: 'Không nêu bắt buộc chung',
    gmatDetail: 'Xét 8 nhóm môn cốt lõi (CS, Data Science, Math, Engineering) + kiểm tra bằng từng nước.',
    english: 'IELTS Academic / TOEFL iBT (không Duolingo)',
    prereq: 'BSc liên quan CS/DS/Math/Engineering; thư động lực.',
    lor: 'Chưa xác minh yêu cầu bắt buộc.',
    deadline: '2027-05-01', deadlineLabel: '01/05/2027',
    scholarship: 'Tham gia NL Scholarship (€5,000 năm 1) & ALSP',
    url: 'https://www.tue.nl/en/education/graduate-school/master-data-science-and-artificial-intelligence/admissions-and-enrollment'
  },
  {
    id: 'nl-uva-ds', country: 'NL', univ: 'University of Amsterdam (UvA)', city: 'Amsterdam',
    name: 'MSc Information Studies: Data Science track', field: 'Data Science',
    bgType: 'cs_math', duration: 1, durationLabel: '1 năm (60 ECTS)',
    tuition: 34200, tuitionLabel: '€34,200/năm (chưa xác nhận trên trang UvA)',
    gmatStatus: 'none', gmatLabel: 'Kiểm tra theo bằng',
    gmatDetail: 'Xét tuyển chọn lọc (một số track giới hạn chỉ tiêu).',
    english: 'IELTS/TOEFL chuẩn (KHÔNG nhận Duolingo, Home, One Skill Retake)',
    prereq: 'BSc liên quan CS, Info Systems, AI hoặc định lượng có lập trình/dữ liệu.',
    lor: 'Tùy kiểm tra trên portal.',
    deadline: '2027-01-31', deadlineLabel: '31/01/2027 (Track DS)',
    scholarship: 'Amsterdam Merit Scholarship (AMS): 15/01/2027',
    url: 'https://www.uva.nl/en/masters/masters-programmes/data-science/application-and-admission'
  },
  {
    id: 'nl-rsm-bim', country: 'NL', univ: 'RSM / Erasmus University', city: 'Rotterdam',
    name: 'MSc Business Information Management (BIM)', field: 'Info Systems',
    bgType: 'biz_tech', duration: 1, durationLabel: '1 năm (60 ECTS)',
    tuition: 28000, tuitionLabel: '€28,000/năm (2027–28 xác nhận)',
    gmatStatus: 'required', gmatLabel: 'GMAT Focus ≥ 565 / GRE ≥ 316',
    gmatDetail: 'Bắt buộc cho bằng ngoài NL: GMAT Focus Edition ≥ 565, hoặc GMAT 10th ≥ 600, hoặc GRE ≥ 316.',
    english: 'Trình độ C1 (IELTS / TOEFL / Cambridge)',
    prereq: 'BSc đại học nghiên cứu, nền tảng kinh doanh/IT/định lượng. Giới hạn TỐI ĐA 500 hồ sơ!',
    lor: 'Nộp GMAT & tiếng Anh trước 31/01 nếu đăng ký sớm.',
    deadline: '2027-05-15', deadlineLabel: '15/05/2027 (hoặc khi đủ 500 đơn)',
    scholarship: 'Kiểm tra học bổng RSM Non-EEA (Trustfonds chỉ cho EEA)',
    url: 'https://www.rsm.nl/education/master/msc-programmes/msc-business-information-management/'
  },
  {
    id: 'nl-tilburg-baor', country: 'NL', univ: 'Tilburg University', city: 'Tilburg',
    name: 'MSc Business Analytics & Operations Research (BAOR)', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 1, durationLabel: '1 năm (60 ECTS)',
    tuition: 19900, tuitionLabel: '€19,900/năm (2026–27 std)',
    gmatStatus: 'required', gmatLabel: 'GRE (Q ≥ 160) / GMAT Focus ≥ 525',
    gmatDetail: 'Nguồn GradBrew ghi bắt buộc GRE (Quant ≥ 160, hiệu lực ≤2 năm); quy chế EER_TiSEM 2026–27 ghi GMAT 10th 600 / GMAT Focus 525 hoặc GRE tương đương. Phí đơn €100.',
    english: 'IELTS Academic 6.5 (Writing & Speaking ≥ 6.0) / TOEFL',
    prereq: 'BSc Econometrics, OR, Math hoặc Business Analytics định lượng + Course List template.',
    lor: 'SOP (thư động lực) bắt buộc.',
    deadline: '2027-04-01', deadlineLabel: '01/04/2027 (kỳ T9; T1: 01/10)',
    scholarship: 'Tilburg Univ. Waiver (miễn 50% học phí diện merit)',
    url: 'https://www.tilburguniversity.edu/education/masters-programs/business-analytics-and-operations-research'
  },
  {
    id: 'nl-uu-ads', country: 'NL', univ: 'Utrecht University', city: 'Utrecht',
    name: 'MSc Applied Data Science', field: 'Data Science',
    bgType: 'cs_math', duration: 1, durationLabel: '1 năm (60 ECTS)',
    tuition: 26100, tuitionLabel: '€22,000–€26,100/năm (2027–28*)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Trang chính ghi €22,000/năm, nhưng trang học phí 2027–28 ghi €26,100 (€25,306 cho 2026–27) — nên dự trù theo mức cao €26,100.',
    english: 'IELTS 6.5 (band ≥ 6.0) / TOEFL 93 (cũ) hoặc 4.5 (mới); không One Skill Retake',
    prereq: 'BSc liên quan có nền tảng Thống kê & Lập trình tốt.',
    lor: 'Kiểm tra biểu mẫu trên trang khoa GSNS.',
    deadline: '2027-04-01', deadlineLabel: '01/04/2027',
    scholarship: 'Utrecht Excellence Scholarship (UES): 01/02/2027',
    url: 'https://www.uu.nl/en/masters/applied-data-science'
  },
  {
    id: 'nl-um-dsdm', country: 'NL', univ: 'Maastricht University', city: 'Maastricht',
    name: 'MSc Data Science for Decision Making (DSDM)', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 25500, tuitionLabel: '€25,500/năm (2027–28 xác nhận)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Lưu ý: trong Studielink chương trình này đăng ký dưới tên tUL (transnationale Universiteit Limburg).',
    english: 'IELTS/TOEFL theo quy định UM',
    prereq: 'BSc Toán/CS/DS/AI/OR tương đương Nuffic; vững Giải tích, ĐSTT, XSTK, Lập trình.',
    lor: 'Không liệt kê bắt buộc trong danh mục giấy tờ DSDM cơ bản.',
    deadline: '2027-05-01', deadlineLabel: '01/05/2027',
    scholarship: 'NL-High Potential: hạn hoàn tất MSc đã đóng 10/12/2026',
    url: 'https://www.maastrichtuniversity.nl/education/master/programmes/data-science-decision-making/admission-requirements'
  },
  {
    id: 'nl-ut-fem', country: 'NL', univ: 'University of Twente', city: 'Enschede',
    name: 'MSc Industrial Engineering & Management – Financial Engineering & Management', field: 'Financial Engineering',
    bgType: 'biz_tech', duration: 2, durationLabel: '2 năm',
    tuition: 22320, tuitionLabel: '€22,320/năm (Non-EEA 2027–2028)',
    gmatStatus: 'required', gmatLabel: 'GMAT / GRE (Quant ≥ 60%)',
    gmatDetail: 'Bắt buộc GMAT hoặc GRE (không quá 5 năm) nếu bằng cử nhân ngoài EEA: percentile Quant ≥ 60%, Verbal ≥ 25%.',
    english: 'IELTS Academic 6.5 (các band ≥ 6.0) / TOEFL iBT 100 (thang cũ); không nhận điểm sau hạn nộp',
    prereq: 'BSc ngành liên quan, CGPA ≥ 80% thang điểm; có Xác suất – Thống kê, Toán và kiến thức Tài chính + Course Descriptions các môn Toán.',
    lor: 'Trang tuyển sinh không nêu; cần thư động lực (tối đa 2 trang) cho đúng chuyên ngành.',
    deadline: '2027-05-01', deadlineLabel: '01/05/2027 (nhập học 01/09)',
    scholarship: 'Xem trang học bổng của University of Twente',
    url: 'https://www.utwente.nl/en/education/master/programmes/industrial-engineering-management/admission/international-students/'
  },

  // --- GERMANY (8 programs) ---
  {
    id: 'de-tum-dea', country: 'DE', univ: 'TU Munich (TUM)', city: 'Munich / Garching',
    name: 'M.Sc. Data Engineering and Analytics', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 13794, tuitionLabel: '€6,897/kỳ (€6,800 + €97 phí HK; WiSe 27/28)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc với bằng Việt Nam',
    gmatDetail: 'GRE chỉ bắt buộc với bằng từ Bangladesh, Trung Quốc, Ấn Độ, Iran, Pakistan. Tổng €6,897/kỳ (~€13,794/năm) từ WiSe 2027/28. Đánh giá 2 vòng (có bài test campus T7–T9). Bắt buộc APS VN.',
    english: 'Chứng chỉ tiếng Anh chuẩn TUM',
    prereq: 'BSc Tin học/CS tương đương B.Sc. Informatics của TUM + mô tả môn học + essay.',
    lor: 'Không bắt buộc (riêng DAAD cần).',
    deadline: '2027-05-31', deadlineLabel: '01/02 – 31/05/2027 (nên nộp trước 31/03)',
    scholarship: 'DAAD (€992/tháng, không trả học phí) / Deutschlandstipendium (€300/tháng)',
    url: 'https://www.tum.de/en/studies/degree-programs/detail/data-engineering-and-analytics-master-of-science-msc'
  },
  {
    id: 'de-tum-mt', country: 'DE', univ: 'TU Munich (TUM)', city: 'Munich / Garching',
    name: 'M.Sc. Management & Technology', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 8000, tuitionLabel: '€4,000/kỳ (~€8,000/năm) + phí HK',
    gmatStatus: 'optional', gmatLabel: 'GMAT tùy chọn (cộng điểm)',
    gmatDetail: 'Chọn đúng chuyên ngành 100% EN (tất cả Management specs + Tech minor Computer Eng/Industrial Eng/Sustainable Energies). GMAT tùy chọn; KHÔNG nhận GRE. Bắt buộc APS VN.',
    english: 'Bài thi chuẩn hoặc ≥12 ECTS học bằng EN hoặc GMAT ≥53rd pct',
    prereq: 'Tối thiểu 140 ECTS khi nộp (≥25 ECTS Business, ≥10 ECTS Econ, ≥15 ECTS Eng/Sci).',
    lor: 'Không bắt buộc ở admission.',
    deadline: '2027-05-31', deadlineLabel: '01/04 – 31/05/2027',
    scholarship: 'Deutschlandstipendium €300/tháng',
    url: 'https://www.mgt.tum.de/programs/master-in-management-technology'
  },
  {
    id: 'de-lmu-sds', country: 'DE', univ: 'LMU Munich', city: 'Munich',
    name: 'M.Sc. Statistics and Data Science', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 194, tuitionLabel: '€0 học phí (+€97/kỳ phí cơ bản)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Xác nhận €0 học phí (+€97/kỳ Grundbeitrag). Có bài test 2 tuần + phỏng vấn vòng 2. Bắt buộc nộp 2 bước: khoa & International Office. Bắt buộc APS VN.',
    english: 'B2 hoặc xác nhận MOI tiếng Anh',
    prereq: 'BSc Thống kê/DS (min 150 ECTS khi nộp), vững nền toán thống kê + R/Python.',
    lor: 'Không bắt buộc ở admission.',
    deadline: '2027-05-15', deadlineLabel: '15/05/2027 (khoa) · 15/07/2027 (IO)',
    scholarship: 'DAAD €992/tháng / Deutschlandstipendium €300/tháng',
    url: 'https://www.stat.lmu.de/en/studies/interested-master/'
  },
  {
    id: 'de-mannheim-mmds', country: 'DE', univ: 'University of Mannheim', city: 'Mannheim',
    name: 'Mannheim Master in Data Science (MMDS)', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 3388, tuitionLabel: '€1,694/kỳ (€1,500 BW + €194 phí HK)',
    gmatStatus: 'required', gmatLabel: 'Bắt buộc GRE 162 Q / 151 V',
    gmatDetail: 'Ứng viên ngoài EU không có bằng Đức bắt buộc GRE: 162 Quant, 151 Verbal (≤5 năm); đây là tiêu chí xét chọn duy nhất cho nhóm này. Yêu cầu điểm Đức ≥ 2.5 (≥70 ECTS CS/toán/thống kê cho ngành gần). Bắt buộc APS VN.',
    english: 'IELTS ≥ 6.0 / TOEFL iBT ≥ 72 (≤5 năm) hoặc bằng ≥50% EN',
    prereq: 'BSc liên quan IT/lập trình, toán/thống kê + GPA tương đương điểm Đức 2.5.',
    lor: 'Không bắt buộc ở admission.',
    deadline: '2027-05-15', deadlineLabel: '01/04 – 15/05/2027',
    scholarship: 'Deutschlandstipendium €300/tháng',
    url: 'https://www.uni-mannheim.de/en/academics/before-your-studies/programs/mannheim-master-in-data-science/'
  },
  {
    id: 'de-rwth-ds', country: 'DE', univ: 'RWTH Aachen', city: 'Aachen',
    name: 'M.Sc. Data Science', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 869, tuitionLabel: '€0 học phí (+€375–€494/kỳ, phí kỳ chưa xác nhận)',
    gmatStatus: 'required', gmatLabel: 'Bắt buộc GRE (Q > 75%ile)',
    gmatDetail: 'Non-EU/EEA BẮT BUỘC GRE: Quant >75th pct, Verbal >15th pct, AW ≥ 3.5 (code 8504). Phí HK gồm vé tàu (nguồn Ardent ghi €494.18/kỳ). Bắt buộc APS VN.',
    english: 'B2 (IELTS ≥ 5.5 / TOEFL iBT ≥ 90)',
    prereq: 'BSc Toán/CS/Vật lý đáp ứng đúng số tín chỉ chuyên môn (CS: Prog 8, DSA 8, DB 6...). *Phí HK gồm Deutschland-Semesterticket.',
    lor: 'Không bắt buộc ở admission.',
    deadline: '2027-03-01', deadlineLabel: '01/03/2027 (Non-EU WiSe; lưu ý check 01/05)',
    scholarship: 'DAAD €992/tháng (tối ưu vì học phí €0)',
    url: 'https://sc.informatik.rwth-aachen.de/de/studium/master/master-data-science/application-for-admission/'
  },
  {
    id: 'de-hd-dcs', country: 'DE', univ: 'Heidelberg University', city: 'Heidelberg',
    name: 'M.Sc. Data and Computer Science', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 3375, tuitionLabel: '€1,687.50/kỳ (€1,500 BW + €187.50 phí HK)',
    gmatStatus: 'none', gmatLabel: 'Không yêu cầu GRE',
    gmatDetail: 'Xét GPA tối thiểu tương đương điểm Đức 2.3 + personal statement. Bắt buộc APS Việt Nam.',
    english: 'IELTS ≥ 6.5 / TOEFL iBT ≥ 90 (hoặc bằng ĐH dạy EN)',
    prereq: 'BSc CS/Math/Physics (≥32 CP CS + luận văn CS).',
    lor: 'Không bắt buộc ở admission.',
    deadline: '2027-03-15', deadlineLabel: '15/03/2027 (mở 01/02)',
    scholarship: 'DAAD / Deutschlandstipendium',
    url: 'https://www.uni-heidelberg.de/en/study/all-subjects/computer-science/data-and-computer-science-master'
  },
  {
    id: 'de-uhh-dsai', country: 'DE', univ: 'University of Hamburg', city: 'Hamburg',
    name: 'M.Sc. Data Science and AI (DSAI)', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 804, tuitionLabel: '€0 học phí (+€402/kỳ gồm vé tàu & phí QL)',
    gmatStatus: 'none', gmatLabel: 'Không yêu cầu GRE',
    gmatDetail: 'WiSe 2026/27: €352 phí HK (gồm €226.80 vé tàu) + €50 phí hành chính = €402/kỳ. Bắt buộc APS VN, nộp qua STiNE.',
    english: 'C1 BẮT BUỘC (IELTS ≥ 7.0 / TOEFL iBT ≥ 95)',
    prereq: 'BSc CS/Math/Stats mạnh (nếu chưa TN còn tối đa 30 ECTS và đã bắt đầu luận văn).',
    lor: 'Không bắt buộc ở admission.',
    deadline: '2027-03-31', deadlineLabel: '15/02 – 31/03/2027',
    scholarship: 'DAAD €992/tháng (tối ưu vì học phí €0)',
    url: 'https://www.inf.uni-hamburg.de/en/studies/master/dsai.html'
  },
  {
    id: 'de-tum-mfas', country: 'DE', univ: 'TU Munich (TUM)', city: 'Munich / Garching',
    name: 'M.Sc. Mathematical Finance and Actuarial Science', field: 'Financial Engineering',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 13794, tuitionLabel: '€6,897/kỳ (€6,800 + €97 phí HK)',
    gmatStatus: 'none', gmatLabel: 'Trang ngành không yêu cầu',
    gmatDetail: 'Trang ngành không nêu GMAT/GRE. Xét tuyển 2 vòng: chấm hồ sơ, sau đó có thể phỏng vấn 20–30 phút bằng tiếng Anh (T7–T8). Cần VPD từ uni-assist và APS cho bằng Việt Nam.',
    english: 'Chứng chỉ tiếng Anh chuẩn TUM (một số môn có thể dạy bằng tiếng Đức)',
    prereq: 'Bằng cử nhân Toán hoặc ngành nặng về Toán (không nhận Quản trị kinh doanh) + bảng kiểm năng lực + thư động lực.',
    lor: 'Không nằm trong danh sách giấy tờ của ngành.',
    deadline: '2027-05-31', deadlineLabel: '31/05/2027 (mở đơn 01/02)',
    scholarship: 'Miễn học phí / học bổng cho SV quốc tế của TUM',
    url: 'https://www.tum.de/en/studies/degree-programs/detail/mathematical-finance-and-actuarial-science-master-of-science-msc'
  },

  // --- FRANCE (7 programs) ---
  {
    id: 'fr-xhec-dsai', country: 'FR', univ: 'HEC Paris & École Polytechnique', city: 'Paris / Saclay',
    name: 'MSc Data Science & AI for Business (X-HEC)', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 2, durationLabel: '2 năm (140 ECTS)',
    tuition: 30718, tuitionLabel: '€61,435 tổng (gồm €2,500 phí SV ngoài EU; ~€30,718/năm)',
    gmatStatus: 'required', gmatLabel: 'Bắt buộc GMAT / Focus / GRE / TAGE',
    gmatDetail: 'Không miễn bài thi. HEC gợi ý GMAT Focus ~645–655 (hoặc GMAT cũ median 710 / GRE ~320). Phí đơn €150.',
    english: 'C1 (IELTS 7.0, không band < 6.5)',
    prereq: 'Cử nhân nền tảng Toán, Kinh tế, Tài chính hoặc Kỹ thuật xuất sắc.',
    lor: '2 thư giới thiệu: 1 học thuật bắt buộc, 1 học thuật hoặc nghề nghiệp.',
    deadline: '2027-02-17', deadlineLabel: '17/02/2027 (Round 3; Round 4: 28/04)',
    scholarship: 'HEC Foundation scholarships + Eiffel (06/01)',
    url: 'https://www.hec.edu/en/master-s-programs/master-science-data-science-ai-business-x-hec'
  },
  {
    id: 'fr-essec-dsbai', country: 'FR', univ: 'ESSEC & CentraleSupélec', city: 'Cergy / Gif-sur-Yvette',
    name: 'Master in Data Sciences & Business AI (DSBAI)', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 2, durationLabel: '1–2 năm',
    tuition: 25173, tuitionLabel: '€34,180 (1 năm) / €50,345 (2 năm, gồm thuế)',
    gmatStatus: 'required', gmatLabel: 'Bắt buộc GMAT / Focus / GRE / TAGE',
    gmatDetail: 'Kỳ 2027 (all taxes included): €34,180 (1 năm) / €50,345 (2 năm). Bảng CentraleSupélec ghi M1 €14,900 + M2 €32,500 Non-EU. Bắt buộc GMAT/Focus/GRE (0839)/TAGE MAGE.',
    english: 'IELTS ≥ 6.5 / TOEFL iBT ≥ 95 / TOEIC ≥ 850',
    prereq: 'Bac+3 (2 năm) hoặc Bac+4 (1 năm).',
    lor: 'Kiểm tra trực tiếp cổng CentraleSupélec.',
    deadline: '2027-01-06', deadlineLabel: '06/01/2027 (R2; R3: 17/02, R4: 26/04)',
    scholarship: 'Eiffel + học bổng trường',
    url: 'https://www.essec.edu/en/program/master-data-sciences-business-analytics/'
  },
  {
    id: 'fr-escp-baai', country: 'FR', univ: 'ESCP Business School', city: 'Paris / Berlin / Madrid',
    name: 'MSc in Business Analytics & AI', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 1, durationLabel: '15 tháng (Grade de Master)',
    tuition: 28200, tuitionLabel: '€28,200 trọn khóa (2027)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc GMAT/GRE',
    gmatDetail: 'Không bắt buộc trong checklist chính thức; phỏng vấn bắt buộc. Phí đơn €130; +€3,600 nếu <240 ECTS.',
    english: 'IELTS / TOEFL / TOEIC L&R',
    prereq: 'Cử nhân ≥180 ECTS (kèm kỳ online nếu <240 ECTS).',
    lor: 'Khuyến nghị mạnh nộp 2 thư giới thiệu.',
    deadline: '2027-01-06', deadlineLabel: 'S1: 06/01 · S2: 15/02 · S3: 30/03 · S4: 02/06',
    scholarship: 'ESCP 10% merit/social exemption',
    url: 'https://escp.eu/programmes/specialised-masters-MSc/MSc-in-Business-Analytics-in-AI'
  },
  {
    id: 'fr-emlyon-dsai', country: 'FR', univ: 'emlyon business school', city: 'Paris',
    name: 'Master in Data Science & AI Strategy', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 1, durationLabel: '12 hoặc 24 tháng',
    tuition: 29300, tuitionLabel: '€29,300 (1 năm) / €39,300 (2 năm)',
    gmatStatus: 'optional', gmatLabel: 'Tùy chọn (Focus 645+ = giảm 10%)',
    gmatDetail: 'Không bắt buộc nhưng GMAT Focus ≥ 645 (cũ 700+) được học bổng Excellence 10%; Focus ≥ 595 giảm 5%.',
    english: 'Bài kiểm tra số & tiếng Anh đầu vào',
    prereq: 'Cử nhân ≥180 ECTS (hệ 2 năm) hoặc 4 năm/Master (hệ 1 năm).',
    lor: 'Theo cổng rolling admissions.',
    deadline: '2027-07-15', deadlineLabel: 'Rolling đến 15/07/2027',
    scholarship: 'Học bổng lên đến 35–50% (Excellence / Dean\'s Choice)',
    url: 'https://em-lyon.com/en/student/master/master-data-science-and-ai-strategy'
  },
  {
    id: 'fr-edhec-daai', country: 'FR', univ: 'EDHEC Business School', city: 'Lille',
    name: 'MSc in Data Analytics & Artificial Intelligence', field: 'Data Science',
    bgType: 'biz_tech', duration: 1.5, durationLabel: '18 tháng',
    tuition: 29900, tuitionLabel: '€29,900 trọn khóa (18 tháng, Lille)',
    gmatStatus: 'optional', gmatLabel: 'Không bắt buộc (khuyến khích)',
    gmatDetail: 'Học phí gốc €29,900 trọn khóa 18 tháng tại campus Lille, dạy 100% tiếng Anh. Phí nộp đơn €100.',
    english: 'IELTS ≥ 6.5 / TOEFL ≥ 92 / Duolingo ≥ 110',
    prereq: 'Cử nhân tối thiểu 3 năm (Kỹ thuật, Kinh doanh hoặc Tài chính).',
    lor: 'Thường 2 thư giới thiệu + CV + thư động lực.',
    deadline: '2027-06-22', deadlineLabel: '22/06/2027 (hạn cuối, xét cuốn chiếu)',
    scholarship: 'Excellence lên đến 25% (đợt sớm); giảm €1,500 nếu nộp trước 15/01/2027',
    url: 'https://www.edhec.edu/en/programmes/masters-degree/apply-online'
  },
  {
    id: 'fr-dauphine-iasd', country: 'FR', univ: 'Paris Dauphine–PSL', city: 'Paris',
    name: 'M2 AI, Systems, Data (IASD)', field: 'Data Science',
    bgType: 'cs_math', duration: 1, durationLabel: '1 năm (M2, 60 ECTS)',
    tuition: 4055, tuitionLabel: '€3,950/năm + €105 CVEC (chưa xác nhận)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Giảng dạy bằng tiếng Anh, sĩ số 45 SV. BẮT BUỘC nộp SONG SONG Études en France + MyCandidature! FAQ của PSL (2024–25) ghi sinh viên ngoài EU đóng như sinh viên Pháp, €254/năm; hãy hỏi trường mức 2027–28.',
    english: 'Tốt tiếng Anh (dạy bằng EN)',
    prereq: 'M1 CS / Toán ứng dụng / DS (tương đương 240 ECTS), vững Python & ML.',
    lor: 'Theo hồ sơ MyCandidature.',
    deadline: '2027-02-01', deadlineLabel: '01/02/2027 (Études en France VN; PSL đợt 1: 26/03–07/06)',
    scholarship: 'Eiffel + xin miễn giảm học phí công lập',
    url: 'https://dauphine.psl.eu/en/training/masters-degrees/applications-and-admissions-for-master/artificial-intelligence-systems-data-iasd-masters-year-2'
  },
  {
    id: 'fr-edhec-fe', country: 'FR', univ: 'EDHEC Business School', city: 'Nice',
    name: 'MSc in Financial Engineering', field: 'Financial Engineering',
    bgType: 'cs_math', duration: 1.5, durationLabel: '16–18 tháng (gồm thực tập 4–6 tháng)',
    tuition: 33400, tuitionLabel: '€33,400 toàn khóa (giảm €1,500 nếu nộp trước 15/01/2027)',
    gmatStatus: 'optional', gmatLabel: 'Tùy chọn GMAT / GRE',
    gmatDetail: 'Không bắt buộc; điểm GMAT / GRE / TAGE MAGE giúp tăng giá trị hồ sơ. Có phỏng vấn video online. Phí đơn €100.',
    english: 'IELTS 6.5 / TOEFL iBT 92 / PTE 65',
    prereq: 'Cử nhân ≥ 3 năm, nền tảng định lượng mạnh hoặc đã học tài chính thị trường.',
    lor: 'Yêu cầu 2 thư giới thiệu.',
    deadline: '2027-01-19', deadlineLabel: '19/01/2027 (Round 2; các vòng sau: 09/03, 20/04, 01/06)',
    scholarship: 'Xem trang học bổng của EDHEC',
    url: 'https://www.edhec.edu/en/programmes/masters-degree/msc-finance/msc-in-financial-engineering'
  },

  // --- SWEDEN (6 programs, quy đổi tham chiếu ~11 SEK = 1 EUR) ---
  {
    id: 'se-kth-ml', country: 'SE', univ: 'KTH Royal Institute of Technology', city: 'Stockholm',
    name: 'MSc Machine Learning', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 17500, tuitionLabel: 'SEK 385,000 tổng (~€17,500/năm*)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Nộp qua UniversityAdmissions.se (phí đơn SEK 900/kỳ cho tối đa 4 nguyện vọng). Hạn nộp giấy tờ & phí: 01/02/2027. *Một nguồn tổng hợp ghi SEK 342,000 cho đa số MSc tại KTH; trang ngành ML chính thức ghi SEK 385,000.',
    english: 'English 6 (IELTS 6.5, band ≥ 5.5 / TOEFL iBT 90)',
    prereq: 'BSc CS/Math/Electrical Eng có nền tảng Đại số tuyến tính, Giải tích, Xác suất & Lập trình.',
    lor: 'Nên chuẩn bị 2 thư giới thiệu cho học bổng SI / KTH.',
    deadline: '2027-01-15', deadlineLabel: '15/01/2027 (giấy tờ/phí: 01/02)',
    scholarship: 'SISGP (08–24/02/2027) / KTH Scholarship (miễn học phí)',
    url: 'https://www.kth.se/en/studies/master/machine-learning/fees-machine-learning-1.909974'
  },
  {
    id: 'se-chalmers-dsai', country: 'SE', univ: 'Chalmers University of Technology', city: 'Gothenburg',
    name: 'MSc Data Science and AI', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 17273, tuitionLabel: 'SEK 95,000/kỳ (~€17,273/năm, 2027–28)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Chalmers tăng học phí 2027/28 từ SEK 80,000 lên SEK 95,000/kỳ (tổng SEK 380,000 cho 2 năm). Nộp qua UniversityAdmissions.se (phí SEK 900).',
    english: 'English 6 (IELTS 6.5, band ≥ 5.5 / TOEFL iBT 90)',
    prereq: '≥30 ECTS Toán (Multivariable Analysis, Linear Algebra, Math Stats), ≥7.5 ECTS Lập trình, ≥7.5 ECTS DSA.',
    lor: 'Kiểm tra biểu mẫu trên trang ngành Chalmers.',
    deadline: '2027-01-15', deadlineLabel: '15/01/2027 (giấy tờ/phí: 01/02)',
    scholarship: 'SISGP (08–24/02/2027) / Chalmers IPOET (75% học phí)',
    url: 'https://www.chalmers.se/en/education/application-and-admission/tuition-fees/'
  },
  {
    id: 'se-uu-ds', country: 'SE', univ: 'Uppsala University', city: 'Uppsala',
    name: 'MSc Data Science', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 13636, tuitionLabel: 'SEK 300,000 tổng (~€13,636/năm)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Đợt đóng đầu tiên SEK 75,000. Nộp qua UniversityAdmissions.se (phí SEK 900/kỳ). Hạn nộp tài liệu & phí: 01/02/2027.',
    english: 'English 6 (IELTS 6.5, band ≥ 5.5 / TOEFL iBT 90)',
    prereq: 'BSc liên quan CS/Toán/Thống kê/Data Science có lập trình & xác suất.',
    lor: 'Cần cho học bổng SI / Uppsala Global.',
    deadline: '2027-01-15', deadlineLabel: '15/01/2027 (giấy tờ/phí: 01/02)',
    scholarship: 'SISGP (08–24/02/2027) / Uppsala Global Scholarship',
    url: 'https://www.uu.se/en/study/programme/masters-programme-data-science-machine-learning-and-statistics'
  },
  {
    id: 'se-lund-dabe', country: 'SE', univ: 'Lund University', city: 'Lund',
    name: 'MSc Data Analytics & Business Economics', field: 'Business Analytics',
    bgType: 'biz_tech', duration: 1, durationLabel: '1 năm (60 ECTS)',
    tuition: 13636, tuitionLabel: 'SEK 150,000 trọn khóa (~€13,636)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Học phí đợt 1: SEK 75,000. Khai giảng 30/08/2027 – 04/06/2028. Nộp qua UniversityAdmissions.se.',
    english: 'English 6 (IELTS 6.5, band ≥ 5.5 / TOEFL iBT 90)',
    prereq: 'BSc Kinh tế, Kinh doanh, Thống kê hoặc ngành định lượng liên quan.',
    lor: 'Không bắt buộc ở hồ sơ cơ bản (nên có cho SISGP).',
    deadline: '2027-01-15', deadlineLabel: '15/01/2027 (giấy tờ/phí: 01/02)',
    scholarship: 'SISGP (08–24/02/2027) / Lund Global Scholarship',
    url: 'https://www.lunduniversity.lu.se/study/data-analytics-and-business-economics-masters-programme-EAGDA'
  },
  {
    id: 'se-su-dsda', country: 'SE', univ: 'Stockholm University', city: 'Stockholm',
    name: 'MSc Data Science, Statistics & Decision Analysis', field: 'Data Science',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 12273, tuitionLabel: 'SEK 270,000 tổng (~€12,273/năm)',
    gmatStatus: 'none', gmatLabel: 'Không bắt buộc',
    gmatDetail: 'Đợt đóng đầu tiên SEK 67,500. Xét điểm môn học, motivation letter & độ liên quan ngành. Nộp qua UniversityAdmissions.se.',
    english: 'English 6 (IELTS 6.5, band ≥ 5.5 / TOEFL iBT 90)',
    prereq: 'BSc CS/System Sciences/Thống kê/Toán + thư động lực.',
    lor: 'Không bắt buộc ở hồ sơ cơ bản.',
    deadline: '2027-01-15', deadlineLabel: '15/01/2027 (giấy tờ/phí: 01/02)',
    scholarship: 'SISGP (08–24/02/2027) / Stockholm Univ. Scholarship',
    url: 'https://www.su.se/english/education/course-catalogue/sd/sdsbo'
  },
  {
    id: 'se-mdu-fe', country: 'SE', univ: 'Mälardalen University', city: 'Västerås',
    name: "Master's Programme in Financial Engineering", field: 'Financial Engineering',
    bgType: 'cs_math', duration: 2, durationLabel: '2 năm (120 ECTS)',
    tuition: 12273, tuitionLabel: 'SEK 270,000 tổng (~€12,273/năm)',
    gmatStatus: 'none', gmatLabel: 'Trang ngành không yêu cầu',
    gmatDetail: 'Trang ngành không nêu GMAT/GRE. Đóng SEK 67,500 trước mỗi kỳ. Nộp qua UniversityAdmissions.se (mã MDU-40000).',
    english: 'English 6 (IELTS 6.5, band ≥ 5.5 / TOEFL iBT 90, TWE ≥ 20)',
    prereq: 'Cử nhân ≥ 180 ECTS, trong đó ≥ 60 ECTS Toán (gồm Xác suất & Thống kê).',
    lor: 'Trang ngành không nêu.',
    deadline: '2027-01-15', deadlineLabel: '15/01/2027 (giấy tờ/phí: 01/02)',
    scholarship: 'Mälardalen University Scholarship (miễn học phí)',
    url: 'https://www.mdu.se/en/malardalen-university/education/international/programme/masters-programme-in-financial-engineering'
  }
];

const COMPANIES = [
  // Belgium
  { country: 'BE', sector: 'Finance', enterprise: ['BNP Paribas Fortis', 'KBC', 'ING', 'Belfius', 'Euroclear', 'Degroof Petercam', "Moody's", 'CM'], startup: ['Keyrock'] },
  { country: 'BE', sector: 'Consulting', enterprise: ['Deloitte', 'PwC', 'EY', 'KPMG', 'Accenture', 'Capgemini', 'CGI', 'Cegeka', 'Delaware', 'Devoteam'], startup: ['Data Minded', 'Dataroots', 'element61', 'Datashift', 'Biztory', 'Sentiance', 'MultiMinds', 'Bluecrux'] },
  { country: 'BE', sector: 'Tech', enterprise: ['Siemens'], startup: ['Collibra', 'Showpad', 'DataCamp', 'Soda Data'] },
  { country: 'BE', sector: 'Retail', enterprise: ['Colruyt Group', 'Procter & Gamble', 'La Lorraine Bakery Group'], startup: [] },
  { country: 'BE', sector: 'Industrial', enterprise: ['Janssen / J&J', 'GSK', 'Pfizer', 'IQVIA', 'imec', 'Port of Antwerp-Bruges', 'Pauwels Consulting', 'VeroTech'], startup: ['Gorilla (Energy Data)'] },
  // Netherlands
  { country: 'NL', sector: 'Finance', enterprise: ['ING', 'ABN AMRO', 'Rabobank', 'NN Group', 'Aegon', 'DLL'], startup: ['Adyen', 'Mollie', 'Bunq', 'Backbase', 'Ohpen'] },
  { country: 'NL', sector: 'Consulting', enterprise: ['EY', 'Deloitte', 'PwC', 'KPMG', 'Capgemini Engineering', 'Accenture'], startup: ['GoDataDriven (Xebia Data)', 'Anchormen', 'Pipple'] },
  { country: 'NL', sector: 'Tech', enterprise: ['ASML', 'NXP Semiconductors', 'Booking.com', 'Philips', 'TomTom', 'Thermo Fisher'], startup: ['Vinted', 'Miro', 'Catawiki', 'Bird', 'Elastic'] },
  { country: 'NL', sector: 'Retail', enterprise: ['Ahold Delhaize (bol.com)', 'Unilever', 'Heineken', 'IKEA NL', 'FrieslandCampina'], startup: ['Picnic', 'Crisp', 'Just Eat Takeaway'] },
  { country: 'NL', sector: 'Industrial', enterprise: ['Shell', 'KLM', 'Port of Rotterdam', 'Maersk NL', 'Vattenfall', 'Siemens Healthineers'], startup: ['Swapfiets', 'Coolblue', 'Leyden Labs', 'Dexter Energy'] },
  // Germany
  { country: 'DE', sector: 'Finance', enterprise: ['Allianz', 'Munich Re', 'Deutsche Bank', 'Commerzbank', 'ING Germany'], startup: ['N26', 'Trade Republic', 'Scalable Capital', 'Raisin'] },
  { country: 'DE', sector: 'Consulting', enterprise: ['McKinsey / QuantumBlack', 'BCG X', 'Bain', 'Deloitte', 'PwC', 'EY', 'KPMG', 'Accenture'], startup: ['Alexander Thamm', 'b.telligent', 'D ONE'] },
  { country: 'DE', sector: 'Tech', enterprise: ['SAP', 'Siemens', 'Bosch', 'BMW', 'Mercedes-Benz', 'VW / CARIAD', 'Infineon'], startup: ['Celonis', 'Aleph Alpha', 'Helsing', 'Personio', 'Contentful', 'GetYourGuide'] },
  { country: 'DE', sector: 'Retail', enterprise: ['Schwarz Group (Lidl)', 'Aldi', 'REWE Group', 'Adidas', 'Henkel', 'Beiersdorf'], startup: ['Zalando', 'HelloFresh', 'Delivery Hero', 'About You'] },
  { country: 'DE', sector: 'Industrial', enterprise: ['Bayer', 'Merck KGaA', 'Boehringer Ingelheim', 'BioNTech', 'E.ON', 'EnBW', 'DHL Group', 'DB'], startup: ['Enpal', '1Komma5°', 'sennder', 'Forto'] },
  // France
  { country: 'FR', sector: 'Finance', enterprise: ['BNP Paribas', 'Société Générale', 'AXA', 'Crédit Agricole'], startup: ['Qonto', 'Alan', 'Lydia', 'Swan'] },
  { country: 'FR', sector: 'Consulting', enterprise: ['BCG', 'Capgemini Invent', 'Deloitte', 'KPMG France', 'Sogeti', 'IBM Interactive'], startup: ['Magellan Consulting', 'Eulidia', 'Ekimetrics', 'Artefact'] },
  { country: 'FR', sector: 'Tech', enterprise: ['Meta FAIR Paris'], startup: ['Mistral AI', 'Dataiku', 'Criteo', 'BlaBlaCar', 'Deezer', 'Doctolib', 'Contentsquare'] },
  { country: 'FR', sector: 'Retail', enterprise: ["L'Oréal", 'Procter & Gamble', 'LVMH', 'Kering', 'Carrefour', 'Danone'], startup: ['Back Market', 'Vestiaire Collective', 'Mirakl'] },
  { country: 'FR', sector: 'Industrial', enterprise: ['TotalEnergies', 'Engie', 'Airbus', 'CMA-CGM', 'Sanofi', 'SNCF'], startup: ['Exotec', 'Verkor', 'Owkin'] },
  // Sweden
  { country: 'SE', sector: 'Finance', enterprise: ['SEB', 'Swedbank', 'Handelsbanken', 'Nordea', 'Skandia'], startup: ['Klarna', 'Trustly', 'Tink', 'Anyfin'] },
  { country: 'SE', sector: 'Consulting', enterprise: ['McKinsey Stockholm', 'BCG Stockholm', 'Deloitte', 'PwC', 'EY', 'Capgemini', 'CGI'], startup: ['Knowit', 'Combitech', 'Etraveli Tech'] },
  { country: 'SE', sector: 'Tech', enterprise: ['Spotify', 'Ericsson', 'Axis Communications', 'King', 'Microsoft Sweden'], startup: ['Truecaller', 'Lovable', 'Sana Labs', 'Legora', 'Kry'] },
  { country: 'SE', sector: 'Retail', enterprise: ['IKEA / Ingka Group', 'H&M Group', 'ICA Gruppen', 'Electrolux'], startup: ['Oatly', 'Mathem', 'Sellpy'] },
  { country: 'SE', sector: 'Industrial', enterprise: ['Volvo Group', 'Volvo Cars', 'Scania', 'AstraZeneca', 'Atlas Copco', 'Sandvik'], startup: ['Einride', 'Polestar', 'Heart Aerospace'] }
];

const CHECKLIST_GROUPS = [
  {
    title: '1. Hồ sơ chung (tất cả 5 nước)',
    items: [
      { id: 'c-passport', text: 'Hộ chiếu bản scan màu còn hạn dài' },
      { id: 'c-cv', text: 'CV học thuật / công việc 1–2 trang tiếng Anh (làm rõ đồ án Data, Toán/Thống kê, code)' },
      { id: 'c-ml', text: 'Thư động lực (Motivation Letter / SOP) cá nhân hóa theo từng trường' },
      { id: 'c-deg', text: 'Bằng tốt nghiệp + bảng điểm tất cả các năm + bản dịch công chứng (sworn translation nếu yêu cầu)' },
      { id: 'c-syl', text: 'Mô tả môn học (Course Descriptions / Syllabus) cho các môn Toán, Thống kê, Kinh tế, CNTT' },
      { id: 'c-eng', text: 'Chứng chỉ tiếng Anh (IELTS Academic 6.5–7.0 / TOEFL — tránh Duolingo nếu nộp Hà Lan)' },
      { id: 'c-gmat', text: 'Điểm GMAT Focus Edition / GRE (nếu nộp KU Leuven, UGent, UAntwerp, TU Delft, RSM, Tilburg, RWTH, Mannheim, HEC, ESSEC)' },
      { id: 'c-lor', text: 'Chuẩn bị sẵn 1–2 thư giới thiệu tiếng Anh (bắt buộc ở X-HEC, VUB nếu hỏi, ESCP khuyến nghị 2 thư)' }
    ]
  },
  {
    title: '2. Bẫy & giấy tờ riêng: 🇧🇪 Bỉ & 🇳🇱 Hà Lan',
    items: [
      { id: 'be-1', text: 'Bỉ: Kiểm tra xác thực bản cứng (UHasselt +1 tuần sau hạn; UAntwerp trước 31/05/2027)' },
      { id: 'be-2', text: 'Bỉ: Hỏi xác nhận đăng ký cư trú (domicile) bằng văn bản khi thuê phòng ở ghép' },
      { id: 'nl-1', text: 'Hà Lan: Đăng ký cả Studielink VÀ cổng riêng của trường (OSIRIS / OLAF / MyApplication)' },
      { id: 'nl-2', text: 'Hà Lan: Chuẩn bị tiền mặt chuyển khoản Escrow IND 2027 (€14,011.68 + học phí năm 1)' },
      { id: 'nl-3', text: 'Hà Lan: Tạo tài khoản ROOM.nl ngay khi đậu; lịch khám lao phổi (TB test) trong 3 tháng đầu' }
    ]
  },
  {
    title: '3. Bẫy & giấy tờ riêng: 🇩🇪 Đức',
    items: [
      { id: 'de-1', text: 'Chứng chỉ APS Việt Nam ($250 USD) — nộp trước cuối T2 (phỏng vấn T5) hoặc cuối T8 (T11)' },
      { id: 'de-2', text: 'Kiểm tra yêu cầu VPD qua uni-assist (mất 4–6 tuần xử lý!)' },
      { id: 'de-3', text: 'Mở tài khoản phong tỏa Sperrkonto (€11,904/năm = €992/tháng) + phí dịch vụ' },
      { id: 'de-4', text: 'Đăng ký địa chỉ Anmeldung trong vòng 2 tuần sau khi nhận nhà' }
    ]
  },
  {
    title: '4. Bẫy & giấy tờ riêng: 🇫🇷 Pháp',
    items: [
      { id: 'fr-1', text: 'Nộp SONG SONG Campus France (Études en France VN) + cổng trường (tránh bị từ chối như Dauphine–PSL)' },
      { id: 'fr-2', text: 'Chứng minh tài chính VLS-TS theo mức mới từ T12/2026: €891.75/tháng (€10,701/năm)' },
      { id: 'fr-3', text: 'Lập hồ sơ bảo lãnh thuê nhà Visale (miễn phí 18–30 tuổi) hoặc GarantMe + DossierFacile' },
      { id: 'fr-4', text: 'Đóng CVEC (€105) trước khi nhập học & xác thực VLS-TS trên ANEF (€100) trong 3 tháng đầu' }
    ]
  },
  {
    title: '5. Bẫy & giấy tờ riêng: 🇸🇪 Thụy Điển',
    items: [
      { id: 'se-1', text: 'Nộp qua UniversityAdmissions.se trước 15/01/2027 (chọn tối đa 4 nguyện vọng và xếp thứ tự ưu tiên)' },
      { id: 'se-2', text: 'Thanh toán lệ phí xét đơn SEK 900 & upload đủ giấy tờ trước 01/02/2027' },
      { id: 'se-3', text: 'Chứng minh tài chính Migrationsverket: SEK 10,656/tháng (≈€11,625/năm) + đóng đợt học phí đầu trước khi xin visa' },
      { id: 'se-4', text: 'Lưu ý luật mới từ 11/06/2026: SV được làm thêm tối đa 15 giờ/tuần (nộp quá giờ có nguy cơ bị thu hồi/từ chối gia hạn permit)' }
    ]
  }
];

const COST_MODEL = {
  BE: {
    visaAnnual: 10800,
    juniorNetMid: 2175,
    bonusNote: '+ meal vouchers ~€160/tháng & thưởng tháng 13',
    student: { major: { shared: 650, private: 1050, other: 430 }, mid: { shared: 470, private: 800, other: 360 } },
    junior: { major: { shared: 620, private: 1020, other: 680 }, mid: { shared: 500, private: 850, other: 620 } }
  },
  NL: {
    visaAnnual: 14012,
    juniorNetMid: 2900,
    bonusNote: '+ 8% holiday allowance (tháng 5); thường KHÔNG có 27% ruling',
    student: { major: { shared: 800, private: 1350, other: 480 }, mid: { shared: 600, private: 1050, other: 420 } },
    junior: { major: { shared: 900, private: 1550, other: 750 }, mid: { shared: 700, private: 1150, other: 680 } }
  },
  DE: {
    visaAnnual: 11904,
    juniorNetMid: 2500,
    bonusNote: 'Ước tính Tax Class 1 (~60% của €45k–€55k gross)',
    student: { major: { shared: 820, private: 1450, other: 460 }, mid: { shared: 520, private: 920, other: 380 } },
    junior: { major: { shared: 820, private: 1600, other: 700 }, mid: { shared: 600, private: 1100, other: 620 } }
  },
  FR: {
    visaAnnual: 10701,
    juniorNetMid: 2650,
    bonusNote: 'Net trước thuế TNCN (~€35k–€52k gross); không còn CAF tự động',
    student: { major: { shared: 750, private: 1100, other: 450 }, mid: { shared: 420, private: 680, other: 360 } },
    junior: { major: { shared: 800, private: 1200, other: 680 }, mid: { shared: 480, private: 780, other: 600 } }
  },
  SE: {
    visaAnnual: 11625,
    juniorNetMid: 2650,
    bonusNote: 'Ước tính quy đổi ~11 SEK = 1 EUR; lương Junior Data tại Stockholm/Gothenburg ~SEK 35k–45k gross/tháng',
    student: { major: { shared: 600, private: 1050, other: 450 }, mid: { shared: 450, private: 800, other: 380 } },
    junior: { major: { shared: 720, private: 1250, other: 650 }, mid: { shared: 520, private: 920, other: 560 } }
  }
};

const SECTOR_NAMES = {
  Finance: 'Tài chính, Ngân hàng & Bảo hiểm',
  Consulting: 'Tư vấn & Data / AI Agencies',
  Tech: 'Tech, SaaS, AI & Bán dẫn',
  Retail: 'Bán lẻ, Luxury & FMCG',
  Industrial: 'Dược, Năng lượng, Hàng không & Logistics'
};

const COUNTRY_DETAILS = {
  BE: {
    slug: 'belgium.html',
    name: 'Bỉ',
    flag: '🇧🇪',
    englishName: 'Belgium',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    heroGradient: 'from-amber-950 via-slate-900 to-slate-900',
    tuitionSummary: '€4,057–€12,558/năm',
    visaSummary: 'Blocked Account (~€10,800/năm)',
    postStudyVisa: '12 tháng tìm việc sau tốt nghiệp',
    juniorSalary: '€2,600–€3,300 gross/th (~€2,000–€2,350 net)',
    perks: 'Meal vouchers (~€150–€170/tháng), thưởng tháng 13, mobility budget/xe công ty.',
    transportTitle: 'Ưu đãi đi lại sinh viên tại Bỉ',
    transportText: 'Brussels STIB/MIVB dưới 25 tuổi chỉ ~€12/năm; De Lijn (Flanders) & TEC (Wallonia) ~€12/tháng; SNCB vé mùa SV 10/12 tháng hoặc Student Multi.',
    housingTip: 'Ưu tiên đăng ký sớm KTX trường (KU Leuven Stuvo €525–€553; UGent €391–€501) để tiết kiệm và tránh thuế nhà thứ 2 ở Brussels. Ở ghép (colocation) dùng chung bếp/WC giúp lương Junior dư €600–€950+/tháng.',
    languageDaily: 'Brussels và các thành phố đại học nói tiếng Anh tốt; Flanders dùng tiếng Hà Lan, Wallonia dùng tiếng Pháp.',
    languageWork: 'Khá nhiều job Data tiếng Anh tại Tech, SaaS, EU hubs và Data agencies; ngân hàng/bảo hiểm/khách hàng nội địa thường ưu tiên tiếng Pháp hoặc Hà Lan.',
    flightTitle: 'SGN → Brussels (BRU) · 1 chặng dừng (16–25h)',
    flightAirlines: 'Qatar Airways (Doha, ~17h10), Cathay Pacific (Hong Kong, ~17h35), Emirates (Dubai, 18h50–24h45), Singapore Airlines (SIN), Vietnam Airlines + Lufthansa.',
    flightTrains: 'Tàu SNCB từ hầm sân bay BRU: Leuven 13–21 phút · Brussels-Central 18 phút · Ghent 54p–1h03 · Antwerp ~41p (từ Brussels) · Namur ~1h01. Lưu ý phụ phí Diabolo.',
    leadNote: 'Chuẩn bị Course Descriptions tiếng Anh & kiểm tra hạn bản cứng/xác thực (UHasselt +1 tuần, UAntwerp 31/05/2027).'
  },
  NL: {
    slug: 'netherlands.html',
    name: 'Hà Lan',
    flag: '🇳🇱',
    englishName: 'Netherlands',
    badgeClass: 'bg-orange-100 text-orange-900 border-orange-200',
    heroGradient: 'from-orange-950 via-slate-900 to-slate-900',
    tuitionSummary: '€19,900–€34,200/năm',
    visaSummary: 'IND 2027: €14,011.68/năm (€1,167.64/th)',
    postStudyVisa: 'Zoekjaar 1 năm (HSM giảm còn €3,122/th)',
    juniorSalary: '€39,000–€52,000 gross/năm (~€2,600–€3,200 net/th)',
    perks: 'Chưa gồm 8% holiday pay (tháng 5). Bẫy 30%→27% ruling từ 01/2027: SV tốt nghiệp tại NL thường KHÔNG đủ điều kiện.',
    transportTitle: 'Cảnh báo đi lại Non-EEA tại Hà Lan',
    transportText: 'Sinh viên ngoài EEA diện học tập KHÔNG được hưởng thẻ tàu xe miễn phí DUO. Giải pháp tiết kiệm: mua xe đạp cũ + gói NS Dal Voordeel cho tàu liên tỉnh.',
    housingTip: 'Khủng hoảng nhà ở nghiêm trọng (~20,200 phòng thiếu). Đăng ký ROOM.nl (~€35), DUWO, SSH ngay khi có thư mời; xác nhận bằng văn bản được đăng ký BSN.',
    languageDaily: 'Thân thiện tiếng Anh nhất trong 4 nước — sinh hoạt, đi chợ, đại học rất dễ dàng.',
    languageWork: 'Rất nhiều job Data tiếng Anh (Booking.com, ASML, NXP, Vinted, scale-ups). Tư vấn tài chính & ngân hàng nội địa thường đòi tiếng Hà Lan.',
    flightTitle: 'SGN → Amsterdam Schiphol (AMS) · 1 chặng dừng (17–22h)',
    flightAirlines: 'Vietnam Airlines + Lufthansa (qua MUC/FRA), EVA Air (Taipei), Thai Airways (Bangkok), China Eastern/Southern (tiết kiệm hơn).',
    flightTrains: 'Tàu NS từ Schiphol: Amsterdam Centraal 14–19p · Leiden 15–21p · Rotterdam 25–27p · Utrecht 29p · Delft 37–42p · Tilburg 1h10–1h21 · Eindhoven 1h25.',
    leadNote: 'Nộp 2 bước bắt buộc: Studielink + cổng riêng trường (OSIRIS/OLAF/MyApplication). Chuẩn bị tiền mặt Escrow IND 2027 & khám lao phổi (TB test) trong 3 tháng đầu.'
  },
  DE: {
    slug: 'germany.html',
    name: 'Đức',
    flag: '🇩🇪',
    englishName: 'Germany',
    badgeClass: 'bg-slate-200 text-slate-900 border-slate-300',
    heroGradient: 'from-slate-900 via-zinc-900 to-amber-950',
    tuitionSummary: '€0 (RWTH/HH/LMU) · €1,500/kỳ (BW) · €4k–€6.9k/kỳ (TUM)',
    visaSummary: 'Sperrkonto: €11,904/năm (€992/th)',
    postStudyVisa: '18 tháng tìm việc + Blue Card (€48,108.60/năm)',
    juniorSalary: '€45,000–€55,000 gross/năm (~€2,250–€2,750 net/th)',
    perks: 'Tax Class 1 (~60% rule of thumb); nhiều vị trí Data Engineer/Scientist đạt €61k–€66k gross/năm.',
    transportTitle: 'Ưu đãi Deutschland-Semesterticket',
    transportText: '€37.80/tháng (WiSe 2026/27 & SoSe 2027) → €40.08/tháng từ WiSe 2027/28, đi không giới hạn tàu vùng toàn nước Đức (không gồm ICE/IC).',
    housingTip: 'KTX Studierendenwerk TB €318/tháng (rất khan hiếm); phòng ở ghép WG trung vị €510/tháng (Munich €800–€850). Chia đều phí Rundfunkbeitrag €18.36/tháng.',
    languageDaily: 'Berlin/Munich ổn; thủ tục hành chính (Anmeldung, Ausländerbehörde, thuê nhà) chủ yếu bằng tiếng Đức.',
    languageWork: 'Cạnh tranh job tiếng Anh gắt cuối 2026. Tiếng Đức B1–B2 là lợi thế lớn cho Junior Data; C1 thường bắt buộc ở tư vấn, tài chính & Mittelstand.',
    flightTitle: 'SGN → Frankfurt (FRA) / Munich (MUC) · Có bay thẳng (~13h)',
    flightAirlines: 'Bay thẳng Vietnam Airlines VN31 (SGN→FRA, ~13h30) & VN33 (SGN→MUC, ~12h55, T2 & T7). 1-stop: Emirates, Thai, Turkish, Qatar, Singapore Airlines.',
    flightTrains: 'Tàu DB ICE / S-Bahn: FRA→Mannheim 31–35p · Heidelberg 54–60p · Karlsruhe 1h02–1h09 · Aachen 1h28–1h30 · Berlin 4h06–4h33 · MUC→Munich Hbf ~39p.',
    leadNote: 'Bắt buộc chứng chỉ APS Việt Nam ($250 USD) nộp trước cuối T2 (phỏng vấn T5) hoặc cuối T8 (T11) + VPD qua uni-assist (4–6 tuần) nếu trường yêu cầu.'
  },
  FR: {
    slug: 'france.html',
    name: 'Pháp',
    flag: '🇫🇷',
    englishName: 'France',
    badgeClass: 'bg-blue-100 text-blue-900 border-blue-200',
    heroGradient: 'from-blue-950 via-indigo-950 to-slate-900',
    tuitionSummary: '€3,950/năm (công lập) · €28.2k–€61.4k (Grandes Écoles)',
    visaSummary: 'VLS-TS (T12/2026): €10,701/năm (€891.75/th)',
    postStudyVisa: 'RECE (ex-APS) 12 tháng (>€2,846.02/th gross)',
    juniorSalary: '€35k–€52k gross/năm (~€2,190–€3,140 net trước thuế)',
    perks: 'Tốt nghiệp X-HEC / ESCP khởi điểm TB €60k–€63k/năm. Thẻ Talent floor €39,582/năm.',
    transportTitle: 'Ưu đãi đi lại sinh viên tại Pháp',
    transportText: 'Paris / Île-de-France: Navigo Imagine R (dưới 26 tuổi) €401.30/năm (~€33.44/tháng, đi trọn Zones 1–5). Lyon TCL 18–25 tuổi: €26–€35/tháng.',
    housingTip: 'CẢNH BÁO TỪ 01/07/2026: SV ngoài EU tự túc KHÔNG còn tự động nhận trợ cấp thuê nhà CAF/APL. Nên chuẩn bị bảo lãnh Visale (miễn phí 18–30 tuổi) hoặc GarantMe + DossierFacile.',
    languageDaily: 'Hành chính (Préfecture, ngân hàng, chủ nhà) gần như 100% tiếng Pháp.',
    languageWork: 'AI labs & scale-ups quốc tế tuyển tiếng Anh (Mistral, Dataiku, Criteo, Meta FAIR). Thực tập/alternance & tập đoàn Pháp thường đòi B2–C1 tiếng Pháp.',
    flightTitle: 'SGN → Paris (CDG) · Có bay thẳng (~13h10–13h55)',
    flightAirlines: 'Bay thẳng Vietnam Airlines VN11 (~13h10, bay đêm) & Air France AF253 (~13h55, bay ngày).',
    flightTrains: 'Tàu RER / TGV từ CDG: Paris trung tâm (RER B ~35–40p) · Massy–Palaiseau/Saclay (TGV 43–49p) · Lille (TGV 49p–1h16) · Lyon Part-Dieu (TGV 1h57–2h09) · Nice (6h29–7h37).',
    leadNote: 'Lưu ý quy trình Campus France (Études en France VN) song song cổng trường (Dauphine–PSL bắt buộc cả hai!), đóng CVEC €105 & xác thực VLS-TS trên ANEF (€100) trong 3 tháng đầu.'
  },
  SE: {
    slug: 'sweden.html',
    name: 'Thụy Điển',
    flag: '🇸🇪',
    englishName: 'Sweden',
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-200',
    heroGradient: 'from-sky-950 via-blue-950 to-slate-900',
    tuitionSummary: 'SEK 150k–385k tổng (~€12.3k–€17.5k/năm)',
    visaSummary: 'Migrationsverket: SEK 10,656/th (~€11,625/năm)',
    postStudyVisa: '12 tháng tìm việc / mở công ty (phí SEK 1,500)',
    juniorSalary: 'SEK 35k–45k gross/th (~€2,300–€3,000 net)',
    perks: 'Quy đổi tham chiếu ~11 SEK = 1 EUR. Môi trường công nghệ phát triển mạnh (Spotify, Klarna, Ericsson, Volvo). Luật mới từ 11/06/2026: SV làm thêm tối đa 15h/tuần.',
    transportTitle: 'Ưu đãi đi lại sinh viên tại Thụy Điển',
    transportText: 'Stockholm (SL), Gothenburg (Västtrafik) & Skåne/Lund (Skånetrafiken) đều có thẻ giảm giá sinh viên (Mecenat/Studentkortet) giảm ~25%–35% vé tháng.',
    housingTip: 'Cần xếp hàng nhà ở sớm (SSSB ở Stockholm, AF Bostäder ở Lund, Boplats/SGS ở Gothenburg). Ở ghép hoặc phòng corridor KTX giúp chi phí ~SEK 4,500–6,500/tháng.',
    languageDaily: 'Thân thiện tiếng Anh hàng đầu châu Âu — giao tiếp, học tập, dịch vụ hàng ngày gần như không gặp rào cản.',
    languageWork: 'Tech & Data/AI labs (Spotify, Klarna, Volvo, AstraZeneca) tuyển tiếng Anh rộng rãi; các vai trò ngân hàng/nhà nước nội địa thường cần tiếng Thụy Điển.',
    flightTitle: 'SGN → Stockholm Arlanda (ARN) · 1 chặng dừng (15–20h)',
    flightAirlines: 'Qatar Airways (Doha), Emirates (Dubai), Thai Airways (Bangkok), Turkish Airlines (Istanbul), EVA Air / Singapore Airlines + SAS.',
    flightTrains: 'Từ Arlanda (ARN): Stockholm Central (Arlanda Express 18p / tàu SL ~38–43p) · Uppsala (tàu SL/Mälartåg ~18–20p). Gothenburg bay GOT hoặc tàu SJ ~3h15.',
    leadNote: 'MỘT cổng nộp chung UniversityAdmissions.se (mở 16/10/2026, đóng 15/01/2027, hạn giấy tờ & lệ phí SEK 900 là 01/02/2027). Kết quả công bố 01/04/2027.'
  }
};

function daysUntil(dateStr) {
  const now = new Date();
  const ref = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(dateStr + 'T00:00:00');
  return Math.ceil((target - ref) / (1000 * 60 * 60 * 24));
}


const SCHOLARSHIPS = [
  { country: 'BE', name: 'Master Mind Scholarships (Flanders)', status: 'upcoming', deadline: '15/01 – 15/03/2027 (tùy trường)', amount: '€5,375 hoặc €10,750/năm + học phí EEA', note: 'KU Leuven 15/01 · UAntwerp 01/02 · UGent cần LoA trước 01/03 · Hasselt 15/03. Xét GPA ≥ 3.5/4.0.' },
  { country: 'BE', name: 'ARES Scholarships (Wallonia)', status: 'closed', deadline: 'ĐÃ ĐÓNG 18/09/2026', amount: 'Toàn phần (học phí + sinh hoạt)', note: 'Đợt mới dự kiến mở tháng 08/2027 cho năm học tiếp theo.' },
  { country: 'BE', name: 'VLIR-UOS ICP Connect', status: 'upcoming', deadline: 'Theo từng ngành chỉ định', amount: 'Toàn phần', note: 'Chỉ áp dụng một số ngành nhất định (ví dụ Transportation Sciences ở UHasselt). Bắt buộc 2 thư giới thiệu.' },
  { country: 'NL', name: 'TU Delft Justus & Louise van Effen', status: 'closed', deadline: 'ĐÃ ĐÓNG 01/12/2026', amount: 'Toàn phần học phí + sinh hoạt', note: 'Hạn năm sau dự kiến ~01/12/2027.' },
  { country: 'NL', name: 'Maastricht UM NL-High Potential', status: 'closed', deadline: 'ĐÃ ĐÓNG 10/12/2026 (admission)', amount: 'Toàn phần học phí + €20,150/13th hoặc €38,750/25th', note: 'Hạn học bổng 01/02/2027 nhưng bắt buộc hoàn tất đơn MSc trước 10/12/2026.' },
  { country: 'NL', name: 'Amsterdam Merit Scholarship (UvA)', status: 'urgent', deadline: '15/01/2027', amount: '~€25,900–€26,125', note: 'Rất cạnh tranh (~1 suất/khoa).' },
  { country: 'NL', name: 'Utrecht Excellence Scholarship (UES)', status: 'upcoming', deadline: '01/02/2027', amount: 'Học phí hoặc học phí + sinh hoạt', note: 'Dành cho sinh viên thuộc top 10% lớp.' },
  { country: 'NL', name: 'NL Scholarship (tuition year 1)', status: 'upcoming', deadline: 'Theo từng trường (TU/e, UM...)', amount: '€5,000 (chỉ năm đầu)', note: 'Không miễn toàn bộ học phí; dùng giảm áp lực năm 1.' },
  { country: 'NL', name: 'Tilburg University Tuition Waiver', status: 'upcoming', deadline: 'Cùng đợt xét tuyển MSc', amount: 'Miễn 50% học phí', note: 'Xét theo thành tích học tập (merit) cho các quốc gia đủ điều kiện.' },
  { country: 'DE', name: 'DAAD Study Scholarships (STEM / All Disciplines)', status: 'upcoming', deadline: 'Cổng mở 01/06 (xem hạn riêng VN)', amount: '€992/tháng + bảo hiểm + €460/năm', note: 'KHÔNG trả học phí — tối ưu nhất khi nộp trường €0 học phí (RWTH Aachen, UHH, LMU). Cần thư giới thiệu.' },
  { country: 'DE', name: 'Deutschlandstipendium', status: 'upcoming', deadline: 'Nộp sau khi có thư mời / nhập học', amount: '€300/tháng (tối thiểu 2 HK)', note: 'Không phân biệt quốc tịch, xét theo thành tích học tập tại từng trường.' },
  { country: 'FR', name: 'France Excellence Vietnam (ĐSQ Pháp)', status: 'closed', deadline: 'ĐÃ ĐÓNG 04/12/2026', amount: 'Toàn phần cho M2 (12 tháng)', note: 'Phỏng vấn T2–T3/2027, kết quả T4–T5/2027.' },
  { country: 'FR', name: 'France Excellence Eiffel 2027', status: 'urgent', deadline: '06/01/2027 (trường nộp CF)', amount: 'Học bổng chính phủ Pháp', note: 'Dành cho ứng viên Master dưới 29 tuổi; phần lớn trường đã khóa vòng đề cử nội bộ.' },
  { country: 'FR', name: 'emlyon Excellence Scholarship', status: 'upcoming', deadline: 'Rolling đến 15/07/2027', amount: 'Giảm 5–10% (hoặc tới 35–50% diện khác)', note: 'GMAT Focus ≥ 645 giảm 10%; Focus ≥ 595 giảm 5%.' },
  { country: 'FR', name: 'EDHEC Excellence / ESCP Merit / HEC Foundation', status: 'upcoming', deadline: 'Ưu tiên các vòng sớm (T1–T3/2027)', amount: '10%–25%+ học phí', note: 'Nộp càng sớm cơ hội học bổng trường càng cao.' },
  { country: 'SE', name: 'SI Scholarship for Global Professionals (SISGP)', status: 'urgent', deadline: '08–24/02/2027 (14:59 CET)', amount: 'Toàn phần học phí + SEK 12,000/tháng', note: 'Việt Nam đủ điều kiện! Cần chứng minh kinh nghiệm làm việc & 2 thư giới thiệu theo mẫu SI; phải đậu admission ngày 01/04/2027.' },
  { country: 'SE', name: 'KTH Scholarship', status: 'urgent', deadline: '15/01/2027 (song song hạn MSc)', amount: 'Miễn 100% học phí (1–2 năm)', note: 'Không bao gồm sinh hoạt phí; dành cho thí sinh đóng học phí nộp nguyện vọng 1 tại KTH.' },
  { country: 'SE', name: 'Chalmers IPOET Scholarship', status: 'urgent', deadline: '15/01/2027 (cổng đóng tháng 1)', amount: 'Giảm 75% học phí', note: 'Ưu tiên ứng viên chọn Chalmers ở nguyện vọng 1 trên UniversityAdmissions.se.' },
  { country: 'SE', name: 'Lund / Uppsala / Stockholm Global Scholarship', status: 'upcoming', deadline: 'Tháng 02/2027 (sau khi nộp UA)', amount: 'Miễn một phần hoặc toàn bộ học phí', note: 'Xét theo thành tích học tập (merit) cho sinh viên ngoài EU/EEA.' }
];
