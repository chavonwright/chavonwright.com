/* =====================================================================
   WRIGHTSITE — shared layout (fresh build)
   Injects sticky header, global footer, Ko-fi widget,
   and the hidden Wright26 Quick Copy Vault (Left-side drawer)
   with complete Copy Deck + Visual Archive (43 Images over Categories).
   ===================================================================== */
(function () {
  "use strict";

  const ROUTES = [
    { label: "Home", href: "index.html" },
    { label: "Healthcare", href: "healthcare.html" },
    { label: "Systems & AI", href: "systems.html" },
    { label: "Advocacy", href: "advocacy.html" },
    { label: "Legislation", href: "legislation.html" },
    { label: "Writing", href: "writing.html" },
    { label: "Resources", href: "resources.html" },
    { label: "CV", href: "cv.html" },
    { label: "Gallery", href: "gallery.html" }
  ];

  function getCurrentFileName() {
    const path = window.location.pathname;
    const segment = path.substring(path.lastIndexOf("/") + 1);
    return segment === "" ? "index.html" : segment.toLowerCase();
  }

  function injectHeader() {
    const currentFile = getCurrentFileName();

    const navItems = ROUTES.map(function (route) {
      const isActive = currentFile === route.href.toLowerCase();
      const activeAttr = isActive ? ' class="active" aria-current="page"' : "";
      return '<li><a href="' + route.href + '"' + activeAttr + '>' + route.label + "</a></li>";
    }).join("");

    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<nav class="nav-container" aria-label="Primary Navigation">' +
        '<a href="index.html" class="brand-link">' +
          "<span>Chavon Wright</span>" +
          '<span class="brand-divider" aria-hidden="true"></span>' +
          "<span>Wright26</span>" +
        "</a>" +
        '<ul class="nav-menu">' + navItems + "</ul>" +
      "</nav>";

    document.body.insertBefore(header, document.body.firstChild);
  }

  function injectFooter() {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="footer-inner">' +
        '<div><strong id="w26-vault-trigger" style="cursor:pointer;" title="Click to open Owner Copy Vault">&copy; 2026 Chavon Wright</strong> &middot; Ocala, FL ' +
        '<span id="w26-key-trigger" style="cursor:pointer;opacity:0.4;font-size:0.85rem;" title="Copy Vault (Ctrl+Shift+C)">&#9881;</span></div>' +
        '<div class="footer-links">' +
          '<a href="https://fundamentalhumanwrights.org" target="_blank" rel="noopener noreferrer">fundamentalhumanwrights.org</a>' +
          '<a href="mailto:cwrightconsult@gmail.com">cwrightconsult@gmail.com</a>' +
          '<a href="mailto:fundamentalhumanwrights@gmail.com">fundamentalhumanwrights@gmail.com</a>' +
          '<a href="https://ko-fi.com/chavonwright" target="_blank" rel="noopener noreferrer">ko-fi.com/chavonwright</a>' +
          '<a href="ops.html" class="ops-link">ops</a>' +
        "</div>" +
      "</div>";

    document.body.appendChild(footer);
  }

  function injectKofiWidget() {
    const script = document.createElement("script");
    script.src = "https://storage.ko-fi.com/cdn/scripts/overlay-widget.js";
    script.defer = true;
    script.onload = function () {
      if (window.kofiWidgetOverlay && typeof window.kofiWidgetOverlay.draw === "function") {
        window.kofiWidgetOverlay.draw("chavonwright", {
          type: "floating-chat",
          "floating-chat.donateButton.text": "Support",
          "floating-chat.donateButton.background-color": "#F7E5E0",
          "floating-chat.donateButton.text-color": "#101010"
        });
      }
    };
    document.body.appendChild(script);
  }

  /* =====================================================================
     VAULT DATA: TEXT COPY (Split by Project & Use)
     ===================================================================== */
  const VAULT_DATA = [
    {
      id: "ac-bio",
      project: "Already Cancelled",
      use: "Show Bio & Description",
      title: "Already Cancelled · Official Show Description",
      text: "Hosted by Chavon Wright, Already Cancelled skips the internet drama by dropping every receipt on Day One. As an AuDHD elder millennial without the spoons to argue online, Chavon puts all her dirt on the table upfront, cancels the plans before you send the invite, defends the 92%, and invites trolls to cross into actionable defamation so she can sue them to fund her nonprofit."
    },
    {
      id: "ac-disclaimer",
      project: "Already Cancelled",
      use: "Intro Script & Legal Disclaimer",
      title: "Episode Intro & Disclaimer Script (\"Argue With Your Mama\")",
      text: "“Welcome to Already Cancelled with Chavon Wright. If you are looking for someone to argue with, argue with your mama. I am AuDHD, I am an elder millennial, and my spoons are strictly allocated. Everything true about me is already on the record in Episode One. Under U.S. law, truth is an absolute defense and pure opinion is free—so call me annoying all day. Cross the line into a provably false statement of fact, and you are officially sponsoring Fundamental Human Wrights Inc. Let's get into it.”"
    },
    {
      id: "ac-pillars",
      project: "Already Cancelled",
      use: "The Seven Pillars",
      title: "The Seven Pillars of Already Cancelled",
      text: "1. Radical AuDHD Transparency: Dropping verified receipts on Day One to protect spoons and refuse internet back-and-forth (\"argue with your mama\").\n2. Litigation Philanthropy: Inviting trolls to cross from free opinion into provably false defamation to fund Fundamental Human Wrights Inc. (501(c)(3)).\n3. Elder Millennial Homebody: Do not send the invite; the plans are already cancelled.\n4. Anti-Hustle & PTO (Prepare The Others): Calling out wealth hoarding, 40-hour underpaid labor, and dead pensions. Zero corporate loyalty.\n5. Dating & The Bar Is In Hell: Swipe all you want; she has already called to cancel.\n6. Media Accountability: Calling out delayed media coverage when receipts were public years ago.\n7. Retiring the \"Ride or Die\" & Protecting the 92%: Unapologetic safe space for Black women. Anyone coming for the 92% gets dragged to filth."
    },
    {
      id: "ac-segments",
      project: "Already Cancelled",
      use: "Recurring Segments",
      title: "Episode 1 Outline & Recurring Segments",
      text: "Episode 1: The Disclosure (Terms of Service)\n\nRecurring Segments:\n• Prepare The Others (PTO): Weekly anti-hustle workplace audit and corporate nonsense breakdown.\n• Exhibit A (Receipts Already Public): Calling out media acting shocked about old news.\n• Retiring the Jersey: Protecting the 92%, auditing relational deficits, and retiring ride-or-die culture.\n• The Bar Is In Hell: Dating app dispatches and pre-cancelled romantic prospects.\n• Slander Watch (Nonprofit Fundraiser): Grading whether internet lies meet actionable defamation thresholds.\n• Don't Invite Me: Homebody dispatches, cancelled plans, and nervous system regulation."
    },
    {
      id: "abc-thesis",
      project: "Access Briefcase",
      use: "Core Philosophy",
      title: "Frontload the Friction (Core Thesis)",
      text: "Frontload the Friction. Design systems that fit real lives—not the other way around. — Chavon Wright"
    },
    {
      id: "abc-definition",
      project: "Access Briefcase",
      use: "Product Mission",
      title: "Access Briefcase & Techcessibility™ Overview",
      text: "Access Briefcase follows the blueprint in the techcessibility™ space designed specifically for those who identify as neurodivergent. Cognitive accessibility software engineered for zero bloat, low friction, and high legibility."
    },
    {
      id: "abc-pac",
      project: "Access Briefcase",
      use: "Neurodivergent Methodologies",
      title: "The PAC Method",
      text: "Created the PAC method to re-engineer learning logic, cognitive workflow navigation, and executive function scaffolding for neurodivergent students and professionals."
    },
    {
      id: "abc-rocket",
      project: "Access Briefcase",
      use: "AI & Task Engines",
      title: "Rocket Docket Task Engine",
      text: "Rocket Docket: Energy-aligned task triage and momentum execution engine built to replace rigid, guilt-driven time-blocking with cognitive ramp-ups."
    },
    {
      id: "saef-motto",
      project: "SAEF-D",
      use: "Motto & Core Marks",
      title: "SAEF-D Latin Motto & Pillars",
      text: "SAEF-D: SALUS · AEQUITAS · EVIDENTIA · FIDES · DIVERSITAS\n(Health · Equity · Evidence · Trust · Diversity)"
    },
    {
      id: "saef-intro",
      project: "SAEF-D",
      use: "Founder Intro & Bio",
      title: "SAEF-D Founder Intro (\"Hey everyone—I'm Chavon\")",
      text: "Hey everyone—I’m Chavon, Chev, Chevy, or CJ. I’m a neurodivergent web developer, writer, systems advocate, and degree hoarder. Pro-tip: when you call it “lifetime learner,” you get a tax break. Mostly I’m a forensics, equity, and psych nerd, though mainly, I’m a researcher, soon-to-be MSN, and dog mom. I code low-friction web tools, draft accessibility legislation, and write on mental health, equity, and the intersections between tech, healthcare, and systemic marginalization."
    },
    {
      id: "saef-mission",
      project: "SAEF-D",
      use: "Initiative & Support Statement",
      title: "SAEF-D Mission & Community Support Note",
      text: "I created SAEF-D as a health initiative to bring dignity, privacy, support, and autonomy back to the forefront of justice. Currently, my focus is on my clinical education and Access Briefcase. Access Briefcase follows the same blueprint in the techcessibility™ space designed specifically for those who identify as neurodivergent. If you have a couple bucks to throw at a future I have every intention of making extraordinary for others, it goes straight toward server hosting, AI APIs, and keeping my work free and accessible—though I may accidentally buy dog food between setting my digital (clutter 😉) assets into the wild. Thank you for supporting the work!"
    },
    {
      id: "saef-coms",
      project: "SAEF-D",
      use: "Ecosystem Directory",
      title: "The .COMS Network",
      text: "chavonwright.com | accessbriefcase.com | techcessibility.com | alreadycancelled.com | saef-d.com | wrightvherzing.com"
    },
    {
      id: "romero-act",
      project: "The Romero Act",
      use: "Legislative Reform",
      title: "The Romero Act (Safety Over Silence) Summary",
      text: "Lead advocate for the Safety Over Silence; Harbor Act of Zach Romero (The Romero Act / SOS Act), advancing voluntary, confidential safe harbor legislation, institutional accountability, and survivor protections."
    },
    {
      id: "romero-postvention",
      project: "The Romero Act",
      use: "Trauma-Informed Systems",
      title: "First Finders & Suicide Loss Postvention Directory",
      text: "Developed specialized, trauma-informed suicide loss postvention directories for first finders, bridging clinical postvention research with immediate, barrier-free somatic and crisis peer resources."
    },
    {
      id: "banner-c1",
      project: "Banners & Headlines",
      use: "Cover Banner Option 1",
      title: "Frontload the Friction (Clinician-Scholar)",
      text: "Main Title: FRONTLOAD THE FRICTION\nPill Tag: AuDHD CLINICIAN-SCHOLAR · NURSING SCIENCE · AI AUDITING\nByline: CJ / CHAVON WRIGHT\n\nCopy: Synthesizing nursing science, forensic psychology, and medicolegal jurisprudence to re-engineer systems that fit real lives. Channeling hyper-focus into low-friction clinical tools, algorithmic safety audits, and unyielding ADA rights defense—grounded in radical honesty and empirical receipts."
    },
    {
      id: "banner-c2",
      project: "Banners & Headlines",
      use: "Cover Banner Option 2",
      title: "Radical & Receptive (Authentic Founder / Dog Mom)",
      text: "Main Title: RADICAL & RECEPTIVE\nPill Tag: TECHCESSIBILITY™ · CLINICAL GROUNDWORK · DOG MOM\nByline: CJ / CHAVON WRIGHT\n\nCopy: Neurodivergent web engineer, researcher, soon-to-be MSN, and unapologetic degree hoarder. Developing the PAC method for neurodivergent learners, building trauma-informed postvention directories for first finders, and coding barrier-free digital tools—powered by interoceptive awareness, clinical groundwork, and high-quality kibble for the pack."
    },
    {
      id: "banner-c3",
      project: "Banners & Headlines",
      use: "Cover Banner Option 3",
      title: "Equity & Evidence (Trauma-Informed & Advocacy)",
      text: "Main Title: EQUITY & EVIDENCE\nPill Tag: TRAUMA-INFORMED SYSTEMS · POSTVENTION · ADVOCACY\nByline: CJ / CHAVON WRIGHT\n\nCopy: Goal-driven, empathy-led, and integrity-focused. Rooted in systemic advocacy, specialized postvention directories, techcessibility™, and trauma-informed systems alongside hospital step-down strategic frameworks—centering autonomy, neurodivergent dignity, and structural equity across tech, healthcare, and law."
    },
    {
      id: "bio-short",
      project: "Bios & Pitches",
      use: "One-Line Pitch",
      title: "One-Sentence Executive Bio",
      text: "Chavon Wright (CJ) is an AuDHD clinician-scholar, systems architect, and founder frontloading friction across clinical informatics, AI safety auditing, and neurodivergent techcessibility™."
    },
    {
      id: "bio-medium",
      project: "Bios & Pitches",
      use: "Short Bio (1 Paragraph)",
      title: "Medium Bio (Program & Conference Profile)",
      text: "Chavon Wright (CJ) operates at the intersection of adult-diagnosed Autism/ADHD, graduate nursing science, forensic psychology (M.S.), and medicolegal jurisprudence. She authors neurodivergent methodologies (PAC method), directs clinical safety and AI governance initiatives, and champions voluntary safe-harbor legislation through the Romero Act."
    },
    {
      id: "bio-master",
      project: "Bios & Pitches",
      use: "Master Narrative Bio",
      title: "Master Clinician-Scholar Narrative Bio",
      text: "“Hey everyone—I’m Chavon, Chev, Chevy, or CJ. I’m a neurodivergent web developer, writer, systems advocate, and chronic degree hoarder (call it a 'lifetime learner' if you want the tax break).\n\nAt the intersection of adult-diagnosed Autism/ADHD, graduate nursing science, forensic psychology (M.S.), and medicolegal jurisprudence, I operate with literal, radical transparency. My work channels hyper-focus processing into high-impact systems reform: authoring the PAC method to re-engineer learning logic for neurodivergent students, designing trauma-informed postvention resources for first finders of suicide loss, and engineering techcessibility™ frameworks to dismantle structural discrimination across institutional spaces.\n\nWhether I'm architecting HL7 FHIR clinical interoperability, auditing algorithmic safety, or advancing voluntary safe harbors through the Romero Act, the principle is non-negotiable: Frontload the friction. Design systems that fit real lives—not the other way around.”"
    },
    {
      id: "card-contact",
      project: "Contact & Credentials",
      use: "Direct Contact Card",
      title: "Executive Contact & Relay Card",
      text: "Chavon Wright\nPhone: (352) 531-7918 (Relay)\nEmail: chavon.wright@gmail.com\nWeb: https://chavonwright.com\nSupport: https://ko-fi.com/chavonwright"
    },
    {
      id: "card-credentials",
      project: "Contact & Credentials",
      use: "Academic Background",
      title: "Academic Background & Degrees",
      text: "• MSN Candidate | Herzing University (40.0 grad credits, 3.55 cGPA, 4.00 science GPA)\n• M.S., Forensic Psychology | Southern New Hampshire University\n• B.S., Integrative Studies | Eastern Oregon University\n• Triple Associate Degrees (Highest Honors, 4.10 GPA) | Lane Community College"
    }
  ];

  /* =====================================================================
     VAULT IMAGES: VISUAL ARCHIVE (43 Images across 6 Categories)
     ===================================================================== */
  const VAULT_IMAGES = [
  {
    "id": "img-port-1",
    "cat": "Portraits & Shoot",
    "title": "2026 Studio Portrait \u00b7 Navy Blazer",
    "year": "2026",
    "src": "cvsitephotos/cjw 2026 navyblazer.jpg",
    "desc": "Executive studio headshot in navy blazer and cream blouse for healthcare, AI governance, and speaking."
  },
  {
    "id": "img-port-2",
    "cat": "Portraits & Shoot",
    "title": "2026 Studio Headshot \u00b7 Direct Gaze",
    "year": "2026",
    "src": "assets/brand/CJWright Image Picture 2026.jpg",
    "desc": "Studio portrait with natural braided updo and pearl studs."
  },
  {
    "id": "img-port-3",
    "cat": "Portraits & Shoot",
    "title": "Web Hero Portrait \u00b7 Soft Dopamine",
    "year": "2026",
    "src": "assets/portraits/chavon-hero.webp",
    "desc": "Homepage hero portrait styled with Wright26 warm palette."
  },
  {
    "id": "img-port-4",
    "cat": "Portraits & Shoot",
    "title": "About the Author \u00b7 Color Portrait",
    "year": "2026",
    "src": "assets/brand/Wright26. 11.26.26. About the Author_ColorPortrait.jpg",
    "desc": "Frontload the Friction official author profile portrait."
  },
  {
    "id": "img-port-5",
    "cat": "Portraits & Shoot",
    "title": "Blue Shoot \u00b7 Meadow Full Length",
    "year": "2026",
    "src": "assets/brand/blueshoot/Generated Image November 30, 2026 - 4_40PM.png",
    "desc": "Full-length outdoor portrait in light blue wrap dress smiling in sunlight meadow."
  },
  {
    "id": "img-port-6",
    "cat": "Portraits & Shoot",
    "title": "Blue Shoot \u00b7 Warm Sun Stand",
    "year": "2026",
    "src": "assets/brand/blueshoot/Generated Image November 30, 2026 - 4_42PM.jpg",
    "desc": "Standing portrait in blue wrap dress with golden hour sun filtering through foliage."
  },
  {
    "id": "img-port-7",
    "cat": "Portraits & Shoot",
    "title": "Blue Shoot \u00b7 3/4 Pose Smiling",
    "year": "2026",
    "src": "assets/brand/blueshoot/Generated Image November 30, 2026 - 4_43PM.jpg",
    "desc": "Three-quarter length pose in blue dress with soft bokeh background."
  },
  {
    "id": "img-port-8",
    "cat": "Portraits & Shoot",
    "title": "Blue Shoot \u00b7 Roadside Golden Hour",
    "year": "2026",
    "src": "assets/brand/blueshoot/Generated Image November 30, 2026 - 4_45PM.jpg",
    "desc": "High-resolution full-length natural portrait along country lane."
  },
  {
    "id": "img-ban-1",
    "cat": "Banners & Covers",
    "title": "Ocala Florida Spring & Dogs Banner",
    "year": "2026",
    "src": "assets/brand/CW_11_30_Cover_Banner_Ocala_v1.png",
    "desc": "Chavon seated with her two dogs in front of the flowing Ocala spring and moss-draped trees with 'Frontload the Friction'."
  },
  {
    "id": "img-ban-2",
    "cat": "Banners & Covers",
    "title": "Wright26 Grid & Botanical Leaves Banner",
    "year": "2026",
    "src": "assets/brand/Research, Accessibility, Tech & Health Bannerplain.png",
    "desc": "Header cover banner with technical grid lines, botanical motifs, and pill tags."
  },
  {
    "id": "img-ban-3",
    "cat": "Banners & Covers",
    "title": "Executive Email Signature Header (600w)",
    "year": "2026",
    "src": "assets/brand/CW_11_30_Gmail_Signature_Top_600w.png",
    "desc": "Professional email signature top header with river backdrop, quote, pillars, and contact info."
  },
  {
    "id": "img-ban-4",
    "cat": "Banners & Covers",
    "title": "AuDHD Clinician-Scholar Profile Infographic",
    "year": "2026",
    "src": "assets/brand/Chavon_Wright_Profile_Infographic.png",
    "desc": "Full four-tier infographic detailing neurodivergent scholar profile, innovation, advocacy, and integrity."
  },
  {
    "id": "img-ban-5",
    "cat": "Banners & Covers",
    "title": "SAEF-D Official Profile Card",
    "year": "2026",
    "src": "assets/brand/Wright26\u23aeSAEF-D_ProfileCard.png",
    "desc": "The complete SAEF-D health initiative card with Latin motto and six .com links."
  },
  {
    "id": "img-ban-6",
    "cat": "Banners & Covers",
    "title": "Stylized Scarf & Glasses Artistic Portrait",
    "year": "2020",
    "src": "cvsitephotos/2020-06-17.jpg",
    "desc": "Vibrant artistic portrait with knit scarf, round glasses, and soft lighting."
  },
  {
    "id": "img-cr-1",
    "cat": "Civil Rights & Organizing",
    "title": "Women's March \u00b7 Stop Transphobia",
    "year": "2019",
    "src": "cvsitephotos/01192019womensstoptransphobia.jpg",
    "desc": "Jan 19, 2019: Organizing on the front lines at the Women's March in Eugene, Oregon."
  },
  {
    "id": "img-cr-2",
    "cat": "Civil Rights & Organizing",
    "title": "MLK Day Keynote with Bakari Sellers",
    "year": "2019",
    "src": "cvsitephotos/1.15.2019BakariSellersMLK.jpg",
    "desc": "Jan 15, 2019: Statewide civil rights programming and youth policy roundtables."
  },
  {
    "id": "img-cr-3",
    "cat": "Civil Rights & Organizing",
    "title": "Curtis Austin \u00b7 Black Panther Party Event",
    "year": "2018",
    "src": "cvsitephotos/4.18.2018CurtisAustinBPP.jpg",
    "desc": "April 18, 2018: Hosting scholar Curtis Austin on Black Panther civil rights history."
  },
  {
    "id": "img-cr-4",
    "cat": "Civil Rights & Organizing",
    "title": "Sistah Summit Panel Discussion",
    "year": "2019",
    "src": "cvsitephotos/5.8.2019SistahSummit.jpg",
    "desc": "May 8, 2019: Directing and facilitating the Sistah Summit intergenerational health panel."
  },
  {
    "id": "img-cr-5",
    "cat": "Civil Rights & Organizing",
    "title": "Sistah Summit \u00b7 Archival B&W",
    "year": "2019",
    "src": "cvsitephotos/5.8.2019SistahSummitbw.jpg",
    "desc": "Black and white documentary capture of community leaders at Sistah Summit."
  },
  {
    "id": "img-cr-6",
    "cat": "Civil Rights & Organizing",
    "title": "Sistah Summit 2018 with Ihkti",
    "year": "2018",
    "src": "cvsitephotos/SistahSummit2018Ihkti.jpg",
    "desc": "2018 summit focusing on reproductive justice and Black women's health equity."
  },
  {
    "id": "img-cr-7",
    "cat": "Civil Rights & Organizing",
    "title": "Youth Empowerment Initiative",
    "year": "2018",
    "src": "cvsitephotos/2018YouthInitiative.jpg",
    "desc": "Community leadership session organizing youth civic engagement."
  },
  {
    "id": "img-cr-8",
    "cat": "Civil Rights & Organizing",
    "title": "Youth Initiative Reflection",
    "year": "2018",
    "src": "cvsitephotos/2018YouthInitiativemirrorwindow.jpg",
    "desc": "Candid community organizing capture during student leadership workshop."
  },
  {
    "id": "img-cr-9",
    "cat": "Civil Rights & Organizing",
    "title": "Gender Equity & Oregon CROWN Act",
    "year": "2019",
    "src": "cvsitephotos/2019genderequity.jpg",
    "desc": "Mobilizing student body governance for the Oregon CROWN Act (HB 2935)."
  },
  {
    "id": "img-acad-1",
    "cat": "Academic & Cultural",
    "title": "Triple Associate Conferral with Yogi",
    "year": "2019",
    "src": "cvsitephotos/LCCGradYogi.jpg",
    "desc": "June 2019: Graduating with highest honors (President's List, 4.10 GPA) across three degrees."
  },
  {
    "id": "img-acad-2",
    "cat": "Academic & Cultural",
    "title": "BAM SLAM Festival Direction \u00b7 Stage",
    "year": "2019",
    "src": "cvsitephotos/bamslam1.jpg",
    "desc": "April 2019: Producing and hosting the Black Arts & Music Festival at Lane Community College."
  },
  {
    "id": "img-acad-3",
    "cat": "Academic & Cultural",
    "title": "BAM SLAM Stage Performance",
    "year": "2019",
    "src": "cvsitephotos/bamslam2.jpg",
    "desc": "On-stage introduction and performance spotlighting regional storytellers."
  },
  {
    "id": "img-acad-4",
    "cat": "Academic & Cultural",
    "title": "BAM SLAM Festival Preparation",
    "year": "2019",
    "src": "cvsitephotos/3152019bamslam.jpg",
    "desc": "March 15, 2019: Production coordination and community artist lineup."
  },
  {
    "id": "img-acad-5",
    "cat": "Academic & Cultural",
    "title": "Pre-Med, Biology & Radiology Roots",
    "year": "2009",
    "src": "cvsitephotos/2009cjwamidol.jpg",
    "desc": "Undergraduate foundational biology, pre-med coursework, and clinical radiology practice."
  },
  {
    "id": "img-acad-6",
    "cat": "Academic & Cultural",
    "title": "Literary Exchange with Nikki Giovanni",
    "year": "2012",
    "src": "cvsitephotos/wrightatlgionvanni.jpg",
    "desc": "Atlanta literary symposium dialogue with acclaimed poet and activist Nikki Giovanni."
  },
  {
    "id": "img-acad-7",
    "cat": "Academic & Cultural",
    "title": "Student Advocacy & Tuition Equity",
    "year": "2018",
    "src": "cvsitephotos/keoughnotuitioncapital.jpg",
    "desc": "Advocating for student debt relief and transparent institutional funding models."
  },
  {
    "id": "img-acad-8",
    "cat": "Academic & Cultural",
    "title": "Early Roots \u00b7 Unicorn 1992",
    "year": "1992",
    "src": "cvsitephotos/unicorn1992.jpg",
    "desc": "Childhood roots, boundless imagination, and early creative spark."
  },
  {
    "id": "img-trav-1",
    "cat": "Global Fieldwork & Athletics",
    "title": "Roman Colosseum \u00b7 Classical Architecture",
    "year": "2017",
    "src": "cvsitephotos/colloseum2017.jpg",
    "desc": "Field exploration of classical Roman engineering and public infrastructure in Rome, Italy."
  },
  {
    "id": "img-trav-2",
    "cat": "Global Fieldwork & Athletics",
    "title": "Costa Rica Rainforest Field Study",
    "year": "2010",
    "src": "cvsitephotos/21costaricahuh.jpg",
    "desc": "Age 21: Ecological field study and biodiversity immersion in Costa Rica."
  },
  {
    "id": "img-trav-3",
    "cat": "Global Fieldwork & Athletics",
    "title": "Montana Big Sky Wilderness Expedition",
    "year": "2016",
    "src": "cvsitephotos/montana.jpg",
    "desc": "Traversing high-elevation trail systems in Big Sky country."
  },
  {
    "id": "img-trav-4",
    "cat": "Global Fieldwork & Athletics",
    "title": "Hilo Hawaii Marathon \u00b7 St. Patty's",
    "year": "2018",
    "src": "cvsitephotos/stpattyhawaiimarathonhilo2018.jpg",
    "desc": "Completing the Hilo marathon course across Big Island coastline."
  },
  {
    "id": "img-trav-5",
    "cat": "Global Fieldwork & Athletics",
    "title": "Rock Climbing & Conditioning 1",
    "year": "2011",
    "src": "cvsitephotos/rockclimb2011.jpg",
    "desc": "Technical vertical climbing and physical endurance training."
  },
  {
    "id": "img-trav-6",
    "cat": "Global Fieldwork & Athletics",
    "title": "Rock Climbing & Conditioning 2",
    "year": "2011",
    "src": "cvsitephotos/rockclimb20112.jpg",
    "desc": "Summit ascent during regional Pacific Northwest outdoor climbing route."
  },
  {
    "id": "img-trav-7",
    "cat": "Global Fieldwork & Athletics",
    "title": "Hawaii Coastal Exploration",
    "year": "2018",
    "src": "cvsitephotos/2018aloha.jpg",
    "desc": "Field studies along volcanic coastlines and tropical ecology."
  },
  {
    "id": "img-trav-8",
    "cat": "Global Fieldwork & Athletics",
    "title": "Buddhist Monks Community Exchange",
    "year": "2012",
    "src": "cvsitephotos/2012monkscjatl.jpg",
    "desc": "Mindfulness, interfaith community dialogue, and meditation in Atlanta."
  },
  {
    "id": "img-brand-1",
    "cat": "Logos & Brand Marks",
    "title": "Access Briefcase \u00b7 Leather Emblem",
    "year": "2026",
    "src": "assets/brand/BrownLeatherBriefcase.png",
    "desc": "The signature embossed leather briefcase emblem for Access Briefcase."
  },
  {
    "id": "img-brand-2",
    "cat": "Logos & Brand Marks",
    "title": "ABC Scrabble Tile Brand Art",
    "year": "2026",
    "src": "assets/brand/ABCScrabble.png",
    "desc": "Dimensional tactile wooden letter tile rendering for Access Briefcase (ABC)."
  },
  {
    "id": "img-brand-3",
    "cat": "Logos & Brand Marks",
    "title": "SAEF-D Latin Motto Square Seal",
    "year": "2026",
    "src": "assets/brand/saef-d latin code square.png",
    "desc": "Geometric Latin motto seal: Salus \u00b7 Aequitas \u00b7 Evidentia \u00b7 Fides \u00b7 Diversitas."
  },
  {
    "id": "img-brand-4",
    "cat": "Logos & Brand Marks",
    "title": "Rocket Docket Energy Engine Mark",
    "year": "2026",
    "src": "WRIGHTSITE/Wright26_RocketDocket_Logo_square.png",
    "desc": "Cognitive momentum ramp and priority execution emblem."
  }
];

  /* =====================================================================
     VAULT UI INJECTION & LOGIC
     ===================================================================== */
  function injectCopyVault() {
    const style = document.createElement("style");
    style.id = "w26-vault-styles";
    style.textContent = `
      #w26-vault-drawer {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        width: min(580px, 94vw);
        background: #FBF6F2;
        border-right: 3px solid #3A2C2A;
        box-shadow: 12px 0 35px rgba(20, 38, 77, 0.32);
        z-index: 99999;
        transform: translateX(-105%);
        transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        display: flex;
        flex-direction: column;
        font-family: 'Atkinson Hyperlegible', sans-serif;
        color: #3A2C2A;
      }
      #w26-vault-drawer.open {
        transform: translateX(0);
      }
      #w26-vault-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(20, 38, 77, 0.45);
        backdrop-filter: blur(2px);
        z-index: 99998;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.25s ease;
      }
      #w26-vault-backdrop.open {
        opacity: 1;
        pointer-events: auto;
      }
      .w26-v-head {
        padding: 14px 18px;
        background: #14264D;
        color: #FFFFFF;
        border-bottom: 2px solid #3A2C2A;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .w26-v-title {
        font-family: 'Bricolage Grotesque', sans-serif;
        font-weight: 800;
        font-size: 1.15rem;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .w26-v-title span {
        background: #D4A762;
        color: #14264D;
        font-family: 'Space Mono', monospace;
        font-size: 0.7rem;
        padding: 2px 8px;
        border-radius: 999px;
      }
      .w26-v-close {
        background: none;
        border: none;
        color: #FFFFFF;
        font-size: 1.4rem;
        cursor: pointer;
        padding: 4px 8px;
        line-height: 1;
      }
      .w26-v-close:hover { color: #D4A762; }

      /* Top Mode Switcher */
      .w26-v-tabs {
        display: flex;
        background: #3A2C2A;
        border-bottom: 2px solid #3A2C2A;
      }
      .w26-v-tab-btn {
        flex: 1;
        background: #3A2C2A;
        color: #F7E5E0;
        border: none;
        padding: 9px 12px;
        font-family: 'Space Mono', monospace;
        font-weight: 700;
        font-size: 0.78rem;
        cursor: pointer;
        text-align: center;
        transition: background 0.15s;
      }
      .w26-v-tab-btn.active {
        background: #F7E5E0;
        color: #14264D;
        border-bottom: 3px solid #D4A762;
      }

      .w26-v-filters {
        padding: 12px 16px 8px;
        background: #F7E5E0;
        border-bottom: 1.5px solid #C4B9AC;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .w26-v-search {
        width: 100%;
        padding: 8px 12px;
        border: 1.5px solid #3A2C2A;
        border-radius: 6px;
        font-family: inherit;
        font-size: 0.9rem;
        background: #FFFFFF;
      }
      .w26-v-chips {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        padding-bottom: 4px;
      }
      .w26-v-chips::-webkit-scrollbar { height: 4px; }
      .w26-v-chips::-webkit-scrollbar-thumb { background: #B39A9A; border-radius: 4px; }
      .w26-chip {
        white-space: nowrap;
        background: #FFFFFF;
        border: 1px solid #3A2C2A;
        border-radius: 999px;
        padding: 3px 10px;
        font-family: 'Space Mono', monospace;
        font-size: 0.72rem;
        font-weight: 700;
        color: #14264D;
        cursor: pointer;
      }
      .w26-chip.active {
        background: #14264D;
        color: #FFFFFF;
      }
      .w26-v-body {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      /* Text Cards */
      .w26-v-card {
        background: #FFFFFF;
        border: 1.5px solid #3A2C2A;
        border-radius: 8px;
        padding: 14px;
        box-shadow: 3px 3px 0 #3A2C2A;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .w26-v-card-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 8px;
      }
      .w26-v-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .w26-v-badge {
        font-family: 'Space Mono', monospace;
        font-size: 0.68rem;
        font-weight: 700;
        text-transform: uppercase;
        padding: 2px 7px;
        border-radius: 4px;
        background: #A2C5E8;
        color: #14264D;
      }
      .w26-v-badge-use {
        background: #F7E5E0;
        color: #94533F;
      }
      .w26-v-copybtn {
        background: #14264D;
        color: #FFFFFF;
        border: 1px solid #3A2C2A;
        border-radius: 4px;
        padding: 4px 10px;
        font-family: 'Space Mono', monospace;
        font-size: 0.72rem;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        box-shadow: 2px 2px 0 #3A2C2A;
      }
      .w26-v-copybtn:hover { background: #94533F; }
      .w26-v-copybtn:active { transform: translate(1px, 1px); box-shadow: 0 0 0 #3A2C2A; }
      .w26-v-card-title {
        font-family: 'Bricolage Grotesque', sans-serif;
        font-weight: 800;
        font-size: 1rem;
        color: #14264D;
        line-height: 1.25;
      }
      .w26-v-card-text {
        font-size: 0.9rem;
        line-height: 1.5;
        white-space: pre-wrap;
        background: #FAF8F5;
        border-left: 3px solid #14264D;
        padding: 8px 10px;
        border-radius: 2px;
        color: #3A2C2A;
      }

      /* Image Cards */
      .w26-v-imgcard {
        background: #FFFFFF;
        border: 1.5px solid #3A2C2A;
        border-radius: 8px;
        padding: 12px;
        box-shadow: 3px 3px 0 #3A2C2A;
        display: grid;
        grid-template-columns: 140px 1fr;
        gap: 14px;
        align-items: start;
      }
      @media(max-width:480px) {
        .w26-v-imgcard { grid-template-columns: 1fr; }
      }
      .w26-v-thumb-wrap {
        width: 100%;
        height: 130px;
        background: #F7E5E0;
        border: 1px solid #3A2C2A;
        border-radius: 6px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .w26-v-thumb {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .w26-v-imginfo {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .w26-v-imgtitle {
        font-family: 'Bricolage Grotesque', sans-serif;
        font-weight: 800;
        font-size: 0.95rem;
        color: #14264D;
        line-height: 1.2;
      }
      .w26-v-imgdesc {
        font-size: 0.82rem;
        line-height: 1.35;
        color: #554442;
      }
      .w26-v-imgactions {
        display: flex;
        gap: 6px;
        margin-top: 4px;
        flex-wrap: wrap;
      }
      .w26-v-actionbtn {
        background: #14264D;
        color: #FFFFFF;
        border: 1px solid #3A2C2A;
        border-radius: 4px;
        padding: 4px 8px;
        font-family: 'Space Mono', monospace;
        font-size: 0.68rem;
        font-weight: 700;
        cursor: pointer;
        text-decoration: none;
      }
      .w26-v-actionbtn:hover { background: #94533F; }

      #w26-vault-corner-btn {
        position: fixed;
        bottom: 18px;
        left: 18px;
        background: #14264D;
        color: #F7E5E0;
        border: 1.5px solid #3A2C2A;
        border-radius: 999px;
        padding: 7px 14px;
        font-family: 'Space Mono', monospace;
        font-size: 0.72rem;
        font-weight: 700;
        cursor: pointer;
        z-index: 99990;
        box-shadow: 2px 2px 0 #3A2C2A;
        opacity: 0.45;
        transition: opacity 0.2s, transform 0.2s;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      #w26-vault-corner-btn:hover {
        opacity: 1;
        transform: scale(1.05);
        background: #94533F;
      }
    `;
    document.head.appendChild(style);

    // Backdrop
    const backdrop = document.createElement("div");
    backdrop.id = "w26-vault-backdrop";
    document.body.appendChild(backdrop);

    // Drawer Container
    const drawer = document.createElement("aside");
    drawer.id = "w26-vault-drawer";
    drawer.setAttribute("aria-label", "Owner Quick Copy Vault");

    drawer.innerHTML = `
      <div class="w26-v-head">
        <div class="w26-v-title">
          <span>VAULT</span> Wright26 Master Deck
        </div>
        <button class="w26-v-close" id="w26-vault-close-btn" aria-label="Close Vault">&times;</button>
      </div>

      <div class="w26-v-tabs">
        <button class="w26-v-tab-btn active" id="w26-tab-text">📝 Copy &amp; Text</button>
        <button class="w26-v-tab-btn" id="w26-tab-img">🖼️ Visual Archive (43 Images)</button>
      </div>

      <div class="w26-v-filters">
        <input type="text" id="w26-vault-search" class="w26-v-search" placeholder="Search by keyword, project, or title..." />
        <div class="w26-v-chips" id="w26-vault-chips"></div>
      </div>

      <div class="w26-v-body" id="w26-vault-list"></div>
    `;

    document.body.appendChild(drawer);

    // Corner Trigger Button
    const cornerBtn = document.createElement("button");
    cornerBtn.id = "w26-vault-corner-btn";
    cornerBtn.innerHTML = `<span>&#9881;</span> Copy Vault`;
    cornerBtn.setAttribute("title", "Owner Copy Vault (Ctrl+Shift+C)");
    document.body.appendChild(cornerBtn);

    // State
    let currentMode = "text"; // "text" or "img"
    let currentTextFilter = "all";
    let currentImgFilter = "all";
    let searchQuery = "";

    const TEXT_FILTERS = [
      { id: "all", label: "All" },
      { id: "Already Cancelled", label: "Already Cancelled" },
      { id: "Access Briefcase", label: "Access Briefcase" },
      { id: "SAEF-D", label: "SAEF-D" },
      { id: "The Romero Act", label: "The Romero Act" },
      { id: "Banners & Headlines", label: "Banners & Titles" },
      { id: "Bios & Pitches", label: "Bios & Pitches" },
      { id: "Contact & Credentials", label: "Contact & Credentials" }
    ];

    const IMG_FILTERS = [
      { id: "all", label: "All Images (43)" },
      { id: "Portraits & Shoot", label: "Portraits & Shoot (2026)" },
      { id: "Banners & Covers", label: "Banners & Covers" },
      { id: "Civil Rights & Organizing", label: "Civil Rights & Organizing" },
      { id: "Academic & Cultural", label: "Academic & Cultural" },
      { id: "Global Fieldwork & Athletics", label: "Travel & Athletics" },
      { id: "Logos & Brand Marks", label: "Logos & Brand Marks" }
    ];

    function renderFilterChips() {
      const chipsEl = document.getElementById("w26-vault-chips");
      chipsEl.innerHTML = "";
      const filters = currentMode === "text" ? TEXT_FILTERS : IMG_FILTERS;
      const activeFilter = currentMode === "text" ? currentTextFilter : currentImgFilter;

      filters.forEach(f => {
        const btn = document.createElement("button");
        btn.className = "w26-chip" + (f.id === activeFilter ? " active" : "");
        btn.textContent = f.label;
        btn.setAttribute("data-filter", f.id);
        btn.addEventListener("click", function() {
          if (currentMode === "text") {
            currentTextFilter = f.id;
          } else {
            currentImgFilter = f.id;
          }
          renderFilterChips();
          renderContent();
        });
        chipsEl.appendChild(btn);
      });
    }

    function renderContent() {
      const listEl = document.getElementById("w26-vault-list");
      listEl.innerHTML = "";
      const q = searchQuery.toLowerCase();

      if (currentMode === "text") {
        const filtered = VAULT_DATA.filter(item => {
          const matchesFilter = (currentTextFilter === "all") || (item.project === currentTextFilter);
          const matchesSearch = !q ||
            item.title.toLowerCase().includes(q) ||
            item.project.toLowerCase().includes(q) ||
            item.use.toLowerCase().includes(q) ||
            item.text.toLowerCase().includes(q);
          return matchesFilter && matchesSearch;
        });

        if (filtered.length === 0) {
          listEl.innerHTML = `<div style="text-align:center; padding:30px; color:#B39A9A; font-family:'Space Mono'; font-size:0.85rem;">No matching snippets found.</div>`;
          return;
        }

        filtered.forEach(item => {
          const card = document.createElement("div");
          card.className = "w26-v-card";
          card.innerHTML = `
            <div class="w26-v-card-top">
              <div class="w26-v-badges">
                <span class="w26-v-badge">${item.project}</span>
                <span class="w26-v-badge w26-v-badge-use">${item.use}</span>
              </div>
              <button class="w26-v-copybtn" data-type="text" data-id="${item.id}">Copy</button>
            </div>
            <div class="w26-v-card-title">${item.title}</div>
            <div class="w26-v-card-text">${item.text}</div>
          `;
          listEl.appendChild(card);
        });

      } else {
        // IMAGE MODE
        const filtered = VAULT_IMAGES.filter(img => {
          const matchesFilter = (currentImgFilter === "all") || (img.cat === currentImgFilter);
          const matchesSearch = !q ||
            img.title.toLowerCase().includes(q) ||
            img.cat.toLowerCase().includes(q) ||
            img.desc.toLowerCase().includes(q) ||
            img.year.toLowerCase().includes(q);
          return matchesFilter && matchesSearch;
        });

        if (filtered.length === 0) {
          listEl.innerHTML = `<div style="text-align:center; padding:30px; color:#B39A9A; font-family:'Space Mono'; font-size:0.85rem;">No matching images found.</div>`;
          return;
        }

        filtered.forEach(img => {
          const card = document.createElement("div");
          card.className = "w26-v-imgcard";
          card.innerHTML = `
            <div class="w26-v-thumb-wrap">
              <img src="${img.src}" alt="${img.title}" class="w26-v-thumb" loading="lazy" />
            </div>
            <div class="w26-v-imginfo">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="w26-v-badge">${img.cat}</span>
                <span style="font-family:'Space Mono', monospace; font-size:0.75rem; color:#94533F; font-weight:700;">${img.year}</span>
              </div>
              <div class="w26-v-imgtitle">${img.title}</div>
              <div class="w26-v-imgdesc">${img.desc}</div>
              <div class="w26-v-imgactions">
                <button class="w26-v-actionbtn" data-type="img-url" data-src="${img.src}">📋 Copy URL</button>
                <button class="w26-v-actionbtn" data-type="img-tag" data-src="${img.src}" data-alt="${img.title}">📋 Copy &lt;img&gt;</button>
                <a href="${img.src}" target="_blank" rel="noopener noreferrer" class="w26-v-actionbtn" style="background:#5F7F4B;">↗ View</a>
              </div>
            </div>
          `;
          listEl.appendChild(card);
        });
      }

      // Attach copy listeners
      listEl.querySelectorAll("button[data-type]").forEach(btn => {
        btn.addEventListener("click", function () {
          const t = this.getAttribute("data-type");
          let toCopy = "";
          if (t === "text") {
            const id = this.getAttribute("data-id");
            const it = VAULT_DATA.find(d => d.id === id);
            if (it) toCopy = it.text;
          } else if (t === "img-url") {
            toCopy = window.location.origin + "/" + this.getAttribute("data-src");
          } else if (t === "img-tag") {
            const s = this.getAttribute("data-src");
            const a = this.getAttribute("data-alt");
            toCopy = `<img src="${s}" alt="${a}" loading="lazy" />`;
          }

          if (toCopy) {
            navigator.clipboard.writeText(toCopy).then(() => {
              const old = this.innerText;
              this.innerText = "✓ Copied!";
              this.style.background = "#5F7F4B";
              setTimeout(() => {
                this.innerText = old;
                this.style.background = "#14264D";
              }, 1600);
            });
          }
        });
      });
    }

    function openVault() {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      document.getElementById("w26-vault-search").focus();
    }

    function closeVault() {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
    }

    // Event Listeners
    cornerBtn.addEventListener("click", openVault);
    backdrop.addEventListener("click", closeVault);
    document.getElementById("w26-vault-close-btn").addEventListener("click", closeVault);

    const fTrigger = document.getElementById("w26-vault-trigger");
    if (fTrigger) fTrigger.addEventListener("click", openVault);
    const kTrigger = document.getElementById("w26-key-trigger");
    if (kTrigger) kTrigger.addEventListener("click", openVault);

    // Keyboard Shortcuts (Ctrl+Shift+C or Escape)
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "C" || e.key === "c")) {
        e.preventDefault();
        drawer.classList.contains("open") ? closeVault() : openVault();
      }
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        closeVault();
      }
    });

    // Check URL hash
    if (window.location.hash === "#vault" || window.location.hash === "#copy") {
      openVault();
    }

    // Mode Tabs
    const tabText = document.getElementById("w26-tab-text");
    const tabImg = document.getElementById("w26-tab-img");

    tabText.addEventListener("click", () => {
      currentMode = "text";
      tabText.classList.add("active");
      tabImg.classList.remove("active");
      renderFilterChips();
      renderContent();
    });

    tabImg.addEventListener("click", () => {
      currentMode = "img";
      tabImg.classList.add("active");
      tabText.classList.remove("active");
      renderFilterChips();
      renderContent();
    });

    // Search Input
    document.getElementById("w26-vault-search").addEventListener("input", function (e) {
      searchQuery = e.target.value;
      renderContent();
    });

    renderFilterChips();
    renderContent();
  }

  function initLayout() {
    injectHeader();
    injectFooter();
    injectKofiWidget();
    injectCopyVault();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLayout);
  } else {
    initLayout();
  }
})();
