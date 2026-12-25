(() => {
  const navEnglish = ["About","Projects","Services","Experience","Testimonials","Education","Certificates","Skills"];
  const navArabic = ["نبذة عني","المشاريع","الخدمات","الخبرة","آراء العملاء","التعليم","الشهادات","المهارات"];
  const pairs = [
    [".nav-contact","Let's Talk <span>↗</span>","لنتحدث <span>↗</span>"],
    [".hero h1","Turning scattered data into <em>actionable</em> business insights.","أحوّل البيانات المتفرقة إلى <em>رؤى عملية</em> تدعم قرارات الأعمال."],
    [".hero-lead","I help business owners and teams bring clarity to their data, automate recurring reports, and make better-informed decisions through practical analytics and business intelligence solutions.","أساعد أصحاب الأعمال والفرق على تنظيم بياناتهم، وأتمتة التقارير الدورية، واتخاذ قرارات أفضل من خلال حلول عملية لتحليل البيانات وذكاء الأعمال."],
    [".hero-actions .button-green","Explore my work <span>↗</span>","استكشف أعمالي <span>↗</span>"],[".hero-actions .button-outline","Get in touch <span>↗</span>","تواصل معي <span>↗</span>"],
    [".hero-meta span:first-child","Remote · Worldwide","عن بُعد · حول العالم"],[".hero-meta span:last-child","Open to freelance & remote roles","متاحة للعمل الحر والفرص عن بُعد"],
    [".profile-card-top>span:first-child","MY APPROACH","منهجي في العمل"],[".profile-kicker","BUSINESS-FIRST ANALYTICS","تحليل يبدأ من احتياج العمل"],
    [".profile-card-main h2","Understand the challenge.<br><em>Make data useful.</em>","افهم التحدي أولاً.<br><em>واجعل البيانات مفيدة.</em>"],
    [".profile-card-main p","Practical analytics and reporting solutions built around the decisions your business needs to make.","حلول عملية للتحليل وإعداد التقارير، تُبنى حول القرارات التي يحتاج نشاطك التجاري إلى اتخاذها."],
    [".profile-capabilities>div:nth-child(1) b","Business Intelligence","ذكاء الأعمال"],[".profile-capabilities>div:nth-child(2) b","Reporting Automation","أتمتة التقارير"],[".profile-capabilities>div:nth-child(3) b","Data Analysis","تحليل البيانات"],[".hero-scroll","SCROLL TO EXPLORE","مرّر لاستكشاف الموقع"],
    [".metrics-note","Experience built through freelance projects and ongoing client relationships · 90% of clients based in Saudi Arabia","خبرة من مشاريع العمل الحر وعلاقات عملاء مستمرة · 90% من العملاء في المملكة العربية السعودية"],
    ["#about .about-grid h2","More than dashboards.<br><em>Clarity for better decisions.</em>","أكثر من مجرد لوحات معلومات.<br><em>وضوح يدعم قرارات أفضل.</em>"],
    ["#about .about-text p:nth-child(1)","I’m Fatma Elshall, a Data Analyst and BI Developer with a business-first approach to analytics. My work starts with understanding the operational challenge—not choosing a tool or building charts for their own sake.","أنا فاطمة الشل، محللة بيانات ومطورة ذكاء أعمال، أتبنى منهجاً يبدأ من فهم احتياج العمل. أبدأ بفهم التحدي التشغيلي، وليس باختيار أداة أو إنشاء رسوم بيانية لمجرد العرض."],
    ["#about .about-text p:nth-child(2)","From organizing scattered data and streamlining reporting workflows to developing interactive dashboards, I focus on making information easier to trust, understand, and act on.","من تنظيم البيانات المتفرقة وتبسيط إجراءات التقارير إلى تطوير لوحات معلومات تفاعلية، أركز على جعل المعلومات أكثر موثوقية ووضوحاً وقابلية للتحويل إلى إجراءات."],
    ["#about .about-text p:nth-child(3)","I work with business owners and teams across different sectors, with a strong focus on clients in Saudi Arabia and the wider Gulf region. I’m also open to remote full-time and part-time opportunities.","أتعاون مع أصحاب الأعمال والفرق في قطاعات مختلفة، مع تركيز خاص على العملاء في المملكة العربية السعودية ومنطقة الخليج. كما أنني منفتحة على فرص العمل عن بُعد بدوام كامل أو جزئي."],
    ["#about .text-link","Connect on LinkedIn","تواصل معي عبر LinkedIn"],
    ["#work .section-heading-row h2","Work that connects data<br>to <em>business outcomes.</em>","أعمال تربط البيانات<br><em>بنتائج الأعمال.</em>"],
    ["#work .section-heading-row>p","A selection of analytics and BI projects demonstrating how I approach business questions, data challenges, and decision support.","مجموعة من مشاريع تحليل البيانات وذكاء الأعمال توضح منهجي في فهم أسئلة العمل وتحديات البيانات ودعم اتخاذ القرار."],
    [".work-footer span","More projects and technical details","المزيد من المشاريع والتفاصيل التقنية"],[".work-footer a","Explore GitHub <span>↗</span>","استكشف GitHub <span>↗</span>"],
    ["#services .section-heading-row h2","Practical solutions.<br><em>Measurable value.</em>","حلول عملية.<br><em>وقيمة قابلة للقياس.</em>"],
    ["#services .section-heading-row>p","Choose the right solution for the business problem, existing data, and the decisions your team needs to make.","اختيار الحل المناسب يبدأ من مشكلة العمل والبيانات المتاحة والقرارات التي يحتاج فريقك إلى اتخاذها."],
    ["#services .service-item:nth-child(1) h3","Business Intelligence & Dashboards","ذكاء الأعمال ولوحات المعلومات"],
    ["#services .service-item:nth-child(1) p","Turn business data into interactive dashboards that track KPIs, reveal performance trends, and give decision-makers a clear view of what matters.","تحويل بيانات العمل إلى لوحات تفاعلية لمتابعة مؤشرات الأداء واكتشاف الاتجاهات ومنح متخذي القرار رؤية واضحة لما يهم."],
    ["#services .service-item:nth-child(2) h3","Reporting & Workflow Automation","أتمتة التقارير وسير العمل"],
    ["#services .service-item:nth-child(2) p","Reduce repetitive manual work by streamlining data updates, recurring reports, and information flows across everyday business tools.","تقليل العمل اليدوي المتكرر من خلال تنظيم تحديثات البيانات والتقارير الدورية وتدفق المعلومات بين أدوات العمل اليومية."],
    ["#services .service-item:nth-child(3) h3","Data Cleaning & Analysis","تنظيف البيانات وتحليلها"],
    ["#services .service-item:nth-child(3) p","Transform inconsistent or scattered data into structured, reliable information, then translate the findings into useful business recommendations.","تحويل البيانات غير المتسقة أو المتفرقة إلى معلومات منظمة وموثوقة، ثم ترجمة النتائج إلى توصيات عملية للأعمال."],
    ["#services .service-item:nth-child(4) h3","Google Workspace Solutions","حلول Google Workspace"],
    ["#services .service-item:nth-child(4) p","Build connected workflows using forms, spreadsheets, automated notifications, and reporting tools to support smoother operations.","إنشاء إجراءات عمل مترابطة باستخدام النماذج وجداول البيانات والإشعارات الآلية وأدوات التقارير لدعم عمليات أكثر سلاسة."],
    ["#experience .section-heading-row h2","Turning analysis into<br><em>business value.</em>","تحويل التحليل إلى<br><em>قيمة للأعمال.</em>"],
    ["#experience .section-heading-row>p","Hands-on experience delivering analytics, reporting, and workflow solutions for business owners and teams through freelance engagements.","خبرة عملية في تقديم حلول تحليل البيانات والتقارير وسير العمل لأصحاب الأعمال والفرق من خلال مشاريع العمل الحر."],
    [".experience-type","FREELANCE · REMOTE","عمل حر · عن بُعد"],[".experience-top h3","Data Analyst & BI Developer","محللة بيانات ومطورة ذكاء أعمال"],
    [".experience-period","Project-based client engagements · Ongoing","مشاريع وتعاونات مع العملاء · مستمر"],
    [".experience-summary","Partner with business owners and teams to turn scattered operational data into reliable reporting and decision support. Start by understanding the business process and the decisions that matter, then build practical solutions around the client’s existing tools and workflows.","أتعاون مع أصحاب الأعمال والفرق لتحويل البيانات التشغيلية المتفرقة إلى تقارير موثوقة تدعم القرار. أبدأ بفهم إجراءات العمل والقرارات المهمة، ثم أبني حلولاً عملية تتوافق مع أدوات العميل وسير العمل لديه."],
    [".experience-highlights li:nth-child(1)","Deliver interactive dashboards and management reports that make KPIs, trends, and operational performance easier to monitor.","تطوير لوحات معلومات تفاعلية وتقارير إدارية تسهّل متابعة مؤشرات الأداء والاتجاهات والأداء التشغيلي."],
    [".experience-highlights li:nth-child(2)","Automate recurring reports and data-update workflows, helping clients reduce manual effort by 40%+.","أتمتة التقارير الدورية وإجراءات تحديث البيانات، بما يساعد العملاء على تقليل الجهد اليدوي بأكثر من 40%."],
    [".experience-highlights li:nth-child(3)","Structure and clean data from spreadsheets and operational sources to improve consistency, visibility, and reporting reliability.","تنظيم وتنظيف البيانات من جداول البيانات والمصادر التشغيلية لتحسين الاتساق ووضوح المعلومات وموثوقية التقارير."],
    [".experience-highlights li:nth-child(4)","Translate business requirements into fit-for-purpose solutions using Excel, Google Workspace, Power BI, and Looker Studio.","تحويل متطلبات العمل إلى حلول مناسبة باستخدام Excel وGoogle Workspace وPower BI وLooker Studio."],
    ["#testimonials .section-heading-row h2","Trusted partnerships.<br><em>Thoughtful delivery.</em>","شراكات مبنية على الثقة.<br><em>وتنفيذ باهتمام.</em>"],
    ["#testimonials .section-heading-row>p","Feedback shared by clients after collaborating on reporting, data analysis, and business support projects.","آراء شاركها العملاء بعد التعاون في مشاريع التقارير وتحليل البيانات ودعم الأعمال."],
    [".testimonial-source p","Client reviews translated from original feedback on freelance platforms.","ترجمة لمراجعات العملاء الأصلية على منصات العمل الحر."],
    [".testimonial-source a","Read more client reviews on Mostaql","اقرأ المزيد من مراجعات العملاء على مستقل"],
    [".education-type","BACHELOR'S DEGREE","درجة البكالوريوس"],[".education-copy h3","Electronics & Communication Engineering","هندسة الإلكترونيات والاتصالات"],[".education-copy p","Al-Azhar University","جامعة الأزهر"],[".education-location","ACADEMIC FOUNDATION","المؤهل الأكاديمي"],
    ["#certifications .section-heading-row h2","Continuous learning.<br><em>Applied in practice.</em>","تعلم مستمر.<br><em>وتطبيق عملي.</em>"],
    ["#certifications .section-heading-row>p","Selected professional programs and credentials supporting my work across data analytics, business analysis, and AI.","مجموعة من البرامج والشهادات المهنية التي تدعم عملي في تحليل البيانات وتحليل الأعمال والذكاء الاصطناعي."],
    [".certification-card:nth-child(1) .certification-info>span","MINISTRY OF COMMUNICATIONS & IT · EGYPT","وزارة الاتصالات وتكنولوجيا المعلومات · مصر"],
    [".certification-card:nth-child(1) h3","Data Analyst Specialist","متخصص تحليل البيانات"],[".certification-card:nth-child(1) p","Digital Egypt Pioneers Initiative (DEPI) · Google Data Analyst Specialist","مبادرة رواد مصر الرقمية (DEPI) · مسار Google Data Analyst Specialist"],
    [".certification-card:nth-child(2) .certification-info>span","GOOGLE · COURSERA","Google · Coursera"],[".certification-card:nth-child(2) h3","Google Advanced Data Analytics","تحليل البيانات المتقدم من Google"],[".certification-card:nth-child(2) p","Professional Certificate · Applied coursework in analytics, statistics, and machine learning.","شهادة مهنية · تطبيقات في تحليل البيانات والإحصاء وتعلم الآلة."],
    [".certification-card:nth-child(3) .certification-info>span","AZM SQUAD · BAC9","AZM Squad · BAC9"],[".certification-card:nth-child(3) h3","Agentic Business Analysis Bootcamp","معسكر تحليل الأعمال Agentic"],[".certification-card:nth-child(3) p","Requirements engineering, stakeholder analysis, process modeling, agile user stories, and AI-assisted business analysis.","هندسة المتطلبات وتحليل أصحاب المصلحة ونمذجة العمليات وقصص المستخدم الرشيقة وتحليل الأعمال بمساعدة الذكاء الاصطناعي."],
    [".certification-card:nth-child(4) .certification-info>span","ALX · AI CAREER ESSENTIALS","ALX · أساسيات الذكاء الاصطناعي"],[".certification-card:nth-child(4) h3","AI Career Essentials","أساسيات المسار المهني للذكاء الاصطناعي"],[".certification-card:nth-child(4) p","AI-augmented professional development skills for the digital age.","مهارات التطوير المهني المدعومة بالذكاء الاصطناعي للعصر الرقمي."],
    [".certification-card:nth-child(5) .certification-info>span","IBM · COURSERA","IBM · Coursera"],[".certification-card:nth-child(5) h3","Delivering Quality Work with Agility","تقديم عمل عالي الجودة بمرونة"],[".certification-card:nth-child(5) p","Course certificate issued by IBM through Coursera · July 2025.","شهادة إتمام دورة مقدمة من IBM عبر Coursera · يوليو 2025."],
    [".certifications-link a","More certificates on LinkedIn <span>↗</span>","المزيد من الشهادات على LinkedIn <span>↗</span>"],
    ["#skills .toolkit-inner h2","Business thinking.<br>Technical <em>execution.</em>","تفكير تجاري.<br><em>وتنفيذ تقني.</em>"],
    [".skills-intro","A practical mix of analytical, technical, and business skills to move from raw data to useful decisions.","مزيج عملي من المهارات التحليلية والتقنية ومهارات الأعمال لتحويل البيانات الخام إلى قرارات مفيدة."],
    [".toolkit-groups>div:nth-child(1) small","BI & DATA VISUALIZATION","ذكاء الأعمال وتصوير البيانات"],[".toolkit-groups>div:nth-child(2) small","DATA ANALYSIS & PREPARATION","تحليل البيانات وتجهيزها"],[".toolkit-groups>div:nth-child(3) small","GOOGLE WORKSPACE & AUTOMATION","Google Workspace والأتمتة"],[".toolkit-groups>div:nth-child(4) small","BUSINESS & ANALYTICAL","مهارات الأعمال والتحليل"],
    [".contact-copy h2","Have a business challenge<br>to solve with <em>data?</em>","هل لديك تحدٍ في العمل<br>يمكن حله <em>بالبيانات؟</em>"],
    [".contact-copy>p","Tell me what you’re working on. Share a little about your business needs, and I’ll get back to you by email.","أخبرني بما تعمل عليه وشارك بعض التفاصيل عن احتياجات عملك، وسأعاود التواصل معك عبر البريد الإلكتروني."],
    [".contact-direct a:nth-child(1)","<small>EMAIL</small>fatmaelshal24@gmail.com","<small>البريد الإلكتروني</small>fatmaelshal24@gmail.com"],[".contact-direct a:nth-child(2)","<small>WHATSAPP</small>+20 100 183 1061","<small>واتساب</small>+20 100 183 1061"],[".contact-direct a:nth-child(3)","<small>LINKEDIN</small>Connect professionally ↗","<small>LINKEDIN</small>تواصل مهنيًا ↗"],
    [".contact-form label[for='contact-name']","Your name","الاسم"],
    [".contact-form label[for='contact-email']","Work email","بريد العمل"],[".contact-form label[for='contact-company']","Company (optional)","الشركة (اختياري)"],
    [".contact-form label[for='contact-message']","How can I help?","كيف يمكنني مساعدتك؟"],
    [".contact-submit","Send message","إرسال الرسالة"],[".form-note","Your message will be sent directly to my email.","ستصل رسالتك مباشرة إلى بريدي الإلكتروني."],
    [".footer-top>p","Data Analyst · BI Developer","محللة بيانات · مطورة ذكاء أعمال"],[".footer-top>a:nth-of-type(2)","Find me on Mostaql ↗","تجدني على مستقل ↗"],[".footer-top>a:nth-of-type(3)","View my Upwork profile ↗","شاهد ملفي على Upwork ↗"],[".footer-top>a:nth-of-type(4)","Find me on Khamsat ↗","تجدني على خمسات ↗"],[".footer-bottom>a","Back to top ↑","العودة للأعلى ↑"],[".footer-bottom>span:last-child","Built around business impact.","نركز على أثر الأعمال."]
  ];
  const sectionLabels = {
    "01 / ABOUT":"01 / نبذة عني","02 / SELECTED WORK":"02 / نماذج من الأعمال","03 / SERVICES":"03 / الخدمات",
    "04 / EXPERIENCE":"04 / الخبرة","05 / CLIENT FEEDBACK":"05 / آراء العملاء","06 / EDUCATION":"06 / التعليم",
    "07 / CERTIFICATIONS & PROFESSIONAL DEVELOPMENT":"07 / الشهادات والتطوير المهني","08 / SKILLS & TOOLKIT":"08 / المهارات والأدوات",
    "09 / LET'S CONNECT":"09 / لنتواصل"
  };
  const projectsAr = [
    ["ذكاء الأعمال · مشروع تطبيقي","لوحة متابعة المشاريع والأداء PMO","حل تقارير إدارية يجمع بيانات المشاريع والمهام والمراحل والموارد في رؤية واحدة، لمساعدة قيادات PMO على اكتشاف مخاطر التسليم ومتابعة أعباء العمل وتحديد الأولويات.","بيانات محاكاة · مشروع للملف الشخصي"],
    ["التجارة الإلكترونية · مشروع تطبيقي","تحليل ربحية التجارة الإلكترونية والتسويق","حل ذكاء أعمال تنفيذي يجمع المبيعات والتسويق والتسويات والمرتجعات لفهم ربحية القنوات والعائد على الإنفاق الإعلاني وهوامش الربح وأداء المرتجعات.","بيانات محاكاة · مشروع للملف الشخصي"],
    ["التحليلات الرقمية · مشروع تطبيقي","لوحة تحليلات التجارة الإلكترونية GA4","تقرير عبر Looker Studio يسهّل على أصحاب الأعمال فهم أداء الموقع، مع التركيز على الإيرادات وسلوك العملاء ومسار التحويل وكفاءة التسويق.","مشروع للملف الشخصي"],
    ["تقارير الأعمال · أعمال عملاء","أتمتة التقارير وتدفقات البيانات","تصميم إجراءات عمل مترابطة باستخدام Google Workspace لتنظيم البيانات التشغيلية وتبسيط التقارير الدورية وتقليل التحديثات اليدوية المتكررة لفرق العمل.","نماذج من أعمال العملاء · التفاصيل السرية محذوفة"]
  ];
  const reviewsAr = [
    "فاطمة مجتهدة وحريصة فعلاً على نجاح المشروع. قدمت أكثر مما كان متوقعاً من حيث جودة المعلومات والمتابعة المستمرة حتى اكتمال العمل. أنصح بالتعامل معها.",
    "كانت تجربة العمل مع فاطمة ممتازة. متعاونة ومحترمة وسريعة في فهم المتطلبات، والتعامل معها مريح طوال فترة العمل. النتيجة ممتازة وأتطلع إلى التعاون معها مرة أخرى.",
    "تجمع فاطمة بين الاحترافية العالية والاهتمام بالتفاصيل. أنجزت المشروع بسرعة مع الالتزام بالمواصفات والمتطلبات المتفق عليها.",
    "احترافية ومنظمة. شكراً على إنجاز العمل في الوقت المحدد.",
    "أنصح بالتعامل مع المهندسة فاطمة. ملتزمة بالمواعيد وتقدم عملاً احترافياً ومبتكراً.",
    "تجربة احترافية وتعاونية ومميزة. شكراً على العمل الممتاز."
  ];
  function setText(el, value) { if (!el) return; el.innerHTML = value; }
  function switchLanguage(lang) {
    const ar = lang === "ar";
    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.querySelectorAll(".main-nav>a:not(.nav-contact)").forEach((el,i) => el.textContent = ar ? navArabic[i] : navEnglish[i]);
    pairs.forEach(([selector,en,translated]) => {
      const el = document.querySelector(selector);
      if (el) setText(el, ar ? translated : en);
    });
    document.querySelectorAll(".section-label").forEach(el => {
      const en = el.dataset.en || el.textContent;
      el.dataset.en = en;
      el.innerHTML = ar ? (sectionLabels[en] || en) : en;
    });
    const metricEn = ["Clients served","Dashboards & reports delivered","Time saved through automation","Returning client rate"];
    const metricAr = ["عميل تم التعاون معه","لوحة معلومات وتقرير تفاعلي","توفير في الوقت عبر الأتمتة","معدل عودة العملاء"];
    document.querySelectorAll(".metric small").forEach((el,i) => el.textContent = ar ? metricAr[i] : metricEn[i]);
    const expertiseAr = [["ذكاء الأعمال","لوحات تفاعلية · متابعة مؤشرات الأداء · مراقبة الأداء"],["أتمتة التقارير","تقارير آلية · تدفقات البيانات · كفاءة العمليات"],["تحليل البيانات","تنظيف البيانات · التحليل الاستكشافي · رؤى الأعمال · التوصيات"]];
    const expertiseEn = [["Business Intelligence","Interactive dashboards · KPI tracking · Performance monitoring"],["Reporting Automation","Automated reporting · Data workflows · Process efficiency"],["Data Analysis","Data cleaning · EDA · Business insights · Recommendations"]];
    document.querySelectorAll(".expertise-row>div").forEach((el,i) => {el.querySelector("b").textContent=(ar?expertiseAr:expertiseEn)[i][0];el.querySelector("small").textContent=(ar?expertiseAr:expertiseEn)[i][1];});
    document.querySelectorAll(".project-card").forEach((el,i) => {
      if (!ar) { const p=portfolioProjects[i]; if(!p)return; const type=el.querySelector('.project-type'); const title=el.querySelector('.project-body h3'); const desc=el.querySelector('.project-body p'); const meta=el.querySelector('.project-meta span:last-child'); if(type)type.textContent=p.category;if(title)title.textContent=p.title;if(desc)desc.textContent=p.summary;if(meta)meta.textContent=p.disclaimer;const links=el.querySelectorAll('.project-links a');if(links[0])links[0].textContent='Project details ↗';if(links[1])links[1].textContent='View dashboard ↗';return;} const p=projectsAr[i]; if(!p)return;
      el.querySelector(".project-type").textContent=p[0];el.querySelector(".project-body h3").textContent=p[1];el.querySelector(".project-body p").textContent=p[2];el.querySelector(".project-meta span:last-child").textContent=p[3];
      const links=el.querySelectorAll(".project-links a");if(links[0])links[0].textContent="تفاصيل المشروع ↗";if(links[1])links[1].textContent="عرض لوحة المعلومات ↗";
    });
    document.querySelectorAll(".testimonial-card").forEach((el,i) => {
      if (!ar) { const r=clientTestimonials[i];if(r){el.querySelector("blockquote").textContent="“"+r.quote+"”";el.querySelector("footer b").textContent=r.source;el.querySelector("footer span").textContent=r.context;}return;}
      el.querySelector("blockquote").textContent="“"+reviewsAr[i]+"”";el.querySelector("footer b").textContent="عميل على مستقل";
      el.querySelector("footer span").textContent=["الالتزام والجودة","تجربة العميل","الاحترافية في التنفيذ","التنظيم والالتزام بالمواعيد","التوصية والتعاون","التعاون"][i];
    });
    document.querySelectorAll(".certification-info b").forEach(el=>el.textContent=ar?"عرض الشهادة ↗":"View certificate ↗");
    document.querySelectorAll(".service-item>small").forEach((el,i)=>el.textContent=["Power BI · Looker Studio · Excel","Google Sheets · Apps Script · Excel","SQL · Excel · Python · Power Query","Google Forms · Sheets · Looker Studio"][i]);
    document.getElementById("contact-name").placeholder=ar?"كيف يمكنني مناداتك؟":"How should I address you?";
    document.getElementById("contact-company").placeholder=ar?"اسم الشركة أو المؤسسة":"Your company or organization";
    document.getElementById("contact-message").placeholder=ar?"أخبرني قليلاً عن مشروعك أو التحدي الذي تواجهه في العمل...":"Tell me a little about your project or business challenge...";
    const toggle=document.querySelector(".language-toggle");
    toggle.innerHTML=ar?"<svg viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='9'></circle><path d='M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18'></path></svg><span>English</span>":"<svg viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='9'></circle><path d='M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18'></path></svg><span>العربية</span>";
    toggle.setAttribute("aria-label",ar?"Switch language to English":"Switch language to Arabic");
  }
  document.querySelector(".language-toggle").addEventListener("click",()=>switchLanguage(document.documentElement.lang==="en"?"ar":"en"));
  switchLanguage("en");
  const targets=document.querySelectorAll(".section-label,.section-heading-row,.metric,.expertise-row>div,.project-card,.service-item,.experience-card,.testimonial-card,.education-card,.certification-card,.toolkit-groups>div,.contact-form");
  targets.forEach(el=>el.classList.add("reveal-on-scroll"));
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:0.12,rootMargin:"0px 0px -30px 0px"});
    targets.forEach(el=>observer.observe(el));
  } else targets.forEach(el=>el.classList.add("is-visible"));
})();