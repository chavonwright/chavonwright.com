/* =====================================================================
   WRIGHTSITE — shared layout (fresh build)
   Injects sticky header, global footer, Ko-fi widget,
   and the hidden Wright26 Quick Copy Vault (Left-side drawer).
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
     WRIGHT26 HIDDEN OWNER COPY VAULT (Left-Side Slide Drawer)
     Shortcut: Ctrl + Shift + C | URL: #vault or #copy | Click footer copy
     ===================================================================== */
  const VAULT_DATA = [
    // --- BY PROJECT: ALREADY CANCELLED ---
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

    // --- BY PROJECT: ACCESS BRIEFCASE / TECHCESSIBILITY ---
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

    // --- BY PROJECT: SAEF-D HEALTH INITIATIVE ---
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

    // --- BY PROJECT: THE ROMERO ACT / SAFETY OVER SILENCE ---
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

    // --- BY USE: BANNERS & SOCIAL COVERS ---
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

    // --- BY USE: EXECUTIVE BIOS & ELEVATOR PITCHES ---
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

    // --- BY USE: CREDENTIALS & CONTACT ---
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

  function injectCopyVault() {
    // Styles
    const style = document.createElement("style");
    style.id = "w26-vault-styles";
    style.textContent = `
      #w26-vault-drawer {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        width: min(540px, 92vw);
        background: #FBF6F2;
        border-right: 3px solid #3A2C2A;
        box-shadow: 10px 0 35px rgba(20, 38, 77, 0.28);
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
        padding: 16px 20px;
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
      .w26-v-filters {
        padding: 12px 18px 8px;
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
        padding: 16px 18px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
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
          <span>VAULT</span> Wright26 Copy Deck
        </div>
        <button class="w26-v-close" id="w26-vault-close-btn" aria-label="Close Vault">&times;</button>
      </div>

      <div class="w26-v-filters">
        <input type="text" id="w26-vault-search" class="w26-v-search" placeholder="Search by keyword, project, or use..." />
        <div class="w26-v-chips" id="w26-vault-chips">
          <button class="w26-chip active" data-filter="all">All</button>
          <button class="w26-chip" data-filter="Already Cancelled">Already Cancelled</button>
          <button class="w26-chip" data-filter="Access Briefcase">Access Briefcase</button>
          <button class="w26-chip" data-filter="SAEF-D">SAEF-D</button>
          <button class="w26-chip" data-filter="The Romero Act">The Romero Act</button>
          <button class="w26-chip" data-filter="Banners & Headlines">Banners &amp; Titles</button>
          <button class="w26-chip" data-filter="Bios & Pitches">Bios &amp; Pitches</button>
          <button class="w26-chip" data-filter="Contact & Credentials">Contact &amp; Credentials</button>
        </div>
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

    // Logic
    let currentFilter = "all";
    let searchQuery = "";

    function renderCards() {
      const listEl = document.getElementById("w26-vault-list");
      listEl.innerHTML = "";

      const filtered = VAULT_DATA.filter(item => {
        const matchesFilter = (currentFilter === "all") || (item.project === currentFilter);
        const q = searchQuery.toLowerCase();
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
            <button class="w26-v-copybtn" data-id="${item.id}">Copy</button>
          </div>
          <div class="w26-v-card-title">${item.title}</div>
          <div class="w26-v-card-text">${item.text}</div>
        `;
        listEl.appendChild(card);
      });

      // Attach copy listeners
      listEl.querySelectorAll(".w26-v-copybtn").forEach(btn => {
        btn.addEventListener("click", function () {
          const id = this.getAttribute("data-id");
          const item = VAULT_DATA.find(d => d.id === id);
          if (item) {
            navigator.clipboard.writeText(item.text).then(() => {
              const old = this.innerText;
              this.innerText = "✓ Copied!";
              this.style.background = "#5F7F4B";
              setTimeout(() => {
                this.innerText = old;
                this.style.background = "#14264D";
              }, 1800);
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

    // Filter Chips
    document.querySelectorAll(".w26-chip").forEach(chip => {
      chip.addEventListener("click", function () {
        document.querySelectorAll(".w26-chip").forEach(c => c.classList.remove("active"));
        this.classList.add("active");
        currentFilter = this.getAttribute("data-filter");
        renderCards();
      });
    });

    // Search Input
    document.getElementById("w26-vault-search").addEventListener("input", function (e) {
      searchQuery = e.target.value;
      renderCards();
    });

    renderCards();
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
