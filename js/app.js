/**
 * CampusVerse Dashboard — navigation, screen rendering, and routing.
 *
 * Uses UI component factories from components.js to build each screen
 * from declarative data definitions instead of duplicated HTML markup.
 */

/* ─── Navigation Data ─────────────────────────────────────── */

const NAV_ITEMS = {
  organizer: [
    ["dashboard", "\u{1F3E0}", "Dashboard Overview", "Plan events, manage budgets, handle permissions, and keep faculty approvals moving without spreadsheet archaeology."],
    ["events", "\u{1F4C5}", "Events & Activities", "Create event proposals, filter status, submit files, and review live event data."],
    ["budget", "\u{1F9FE}", "Budget & Finance", "Track approved, spent, remaining, sponsorship income, and expense proofs."],
    ["team", "\u{1F9D1}\u200D\u{1F4BB}", "Tasks & Team", "Assign work, track status, attendance, internal notes, and progress."],
    ["documents", "\u{1F4C4}", "Permissions & Documents", "Upload files, manage versions, and follow approval comments."],
    ["sponsors", "\u{1F91D}", "Sponsorships & Guests", "Manage sponsors, guests, invites, and thank-you letters."],
    ["reports", "\u{1F9EE}", "Reports & Analytics", "Generate AI-assisted post-event and annual reports."],
    ["communication", "\u{1F4AC}", "Communication Hub", "Chat with faculty, principal office, and the AI event bot."],
    ["settings", "\u2699\uFE0F", "Settings", "Manage forum profile, ERP connection, and notifications."],
    ["mobile", "\u{1F4F1}", "Mobile Organizer", "Responsive mobile dashboard for organizers on the move."]
  ],
  faculty: [
    ["facultyDashboard", "\u{1F3E0}", "Faculty Dashboard", "Review pending approvals, upcoming events, active forums, and expense alerts."],
    ["facultyApprovals", "\u2705", "Approvals & Feedback", "Approve, reject, annotate, and comment on organizer proposals."],
    ["facultyBudget", "\u{1F4B3}", "Budget Monitoring", "Monitor forum expenses and budget health in real time."],
    ["reports", "\u{1F9EE}", "Reports", "Review generated reports before they go to principal/admin."],
    ["communication", "\u{1F4AC}", "Communication", "Give instant feedback to organizers."]
  ],
  admin: [
    ["adminOverview", "\u{1F3DB}\uFE0F", "College Overview", "See approved events, final approvals, budget allocation, and college-wide calendar."],
    ["adminOverview", "\u{1F4C6}", "Event Calendar", "Cross-department calendar with approval state."],
    ["adminAnalytics", "\u{1F4CA}", "Analytics Dashboard", "View participation, funds, CSR, and compliance metrics."],
    ["budget", "\u{1F4BC}", "Budget & Fund Allocation", "Allocate funds and monitor utilization."],
    ["reports", "\u{1F4D1}", "Reports & Compliance", "Generate annual college event report in one click."],
    ["adminUsers", "\u{1F511}", "User Management", "Manage roles, permissions, and access scopes."]
  ]
};

const ROLE_LABELS = {
  organizer: "Organizer",
  faculty: "Faculty Head",
  admin: "Principal / Admin"
};

/* ─── Screen Renderers ────────────────────────────────────── */

const SCREENS = {
  dashboard() {
    const metrics = UI.metricRow([
      { label: "Events hosted", value: "18", trend: "+4 this semester", icon: "\u{1F4C5}" },
      { label: "Total participants", value: "4,860", trend: "92% check-in rate", icon: "\u{1F465}" },
      { label: "Budget used", value: "\u20B93.8L / \u20B95.2L", trend: "\u20B91.4L remaining", icon: "\u{1F9FE}" },
      { label: "Sponsorship", value: "\u20B91.25L", trend: "3 active leads", icon: "\u{1F91D}" }
    ]);

    const chart = UI.card([
      UI.sectionHead("Event performance", "Attendance vs satisfaction across recent activities.",
        UI.legend([["Attendance", ""], ["Satisfaction", "violet"]])),
      UI.barChart([
        ["72%", "80%", "Hackathon"], ["58%", "66%", "Webinar"],
        ["84%", "78%", "Fest"],      ["46%", "62%", "Trip"],
        ["68%", "72%", "Placement"], ["76%", "88%", "Workshop"]
      ])
    ].join(""));

    const notifications = UI.card([
      UI.sectionHead("Notifications", "Approvals, reminders, and team updates."),
      UI.list([
        UI.listItem("Principal approved TechVerse 2026", "Final permission letter is ready to download.", "Approved", "green"),
        UI.listItem("Budget proof required", "Upload decor vendor GST bill before Friday.", "Action", "amber"),
        UI.listItem("Faculty suggested changes", "Add safety plan to Sinhagad study trip proposal.", "Review")
      ])
    ].join(""));

    const quickActions = UI.card([
      UI.sectionHead("Quick actions", "Frequent organizer workflows."),
      UI.filterBar(
        UI.primaryBtn("Create New Event", "events") +
        UI.ghostBtn("Request Budget", "budget") +
        UI.ghostBtn("Upload Document", "documents")
      )
    ].join(""));

    return metrics +
      `<div class="grid main-layout" style="margin-top:18px;">${chart}<div class="grid">${notifications}${quickActions}</div></div>`;
  },

  events() {
    const filters = UI.filterBar(
      UI.chipBtn("Upcoming", true) + UI.chipBtn("Ongoing") + UI.chipBtn("Completed") +
      UI.chipBtn("Department: Computer") + UI.chipBtn("Type: Workshop")
    );

    const card1 = UI.eventCard({
      eyebrow: "Upcoming / Technical",
      title: "TechVerse Hackathon 2026",
      statusText: "Faculty review",
      statusVariant: "amber",
      meta: [["Date", "12 Aug 2026"], ["Venue", "Main Auditorium"], ["Budget", "\u20B985,000 pending"], ["Participants", "420 expected"]],
      workflow: [["Organizer", "Submitted", "done"], ["Faculty", "Reviewing", "current"], ["Principal", "Waiting"], ["Admin", "Publish"]],
      actions: UI.filterBar(UI.primaryBtn("View Event Details", "eventDetails") + UI.ghostBtn("Send reminder"))
    });

    const card2 = UI.eventCard({
      eyebrow: "Completed / Seminar",
      title: "AI Careers Webinar",
      statusText: "Report ready",
      statusVariant: "green",
      meta: [["Date", "24 Jun 2026"], ["Venue", "Online + Lab 402"], ["Budget", "\u20B918,400 spent"], ["Participants", "286 attended"]],
      actions: UI.filterBar(UI.ghostBtn("Open Analytics", "reports") + UI.ghostBtn("Upload Photos"))
    });

    const createForm = UI.card([
      UI.sectionHead("Create New Event", "Detailed proposal form with files, objectives, team members, and faculty submission.", UI.statusBadge("Draft autosaved")),
      UI.formGrid([
        UI.formField("Event Name", '<input value="Cloud Computing Bootcamp">'),
        UI.formField("Date", '<input type="date" value="2026-09-08">'),
        UI.formField("Type", "<select><option>Workshop</option><option>Webinar</option><option>Trip</option><option>Placement</option></select>"),
        UI.formField("Expected Participants", '<input value="180">'),
        UI.formField("Venue", '<input value="Seminar Hall B">'),
        UI.formField("Registration Fees", '<input value="\u20B999">'),
        UI.formField("Description & Objectives", '<textarea>Hands-on AWS fundamentals session for second and third year students with certification guidance.</textarea>', true),
        UI.formField("Proposal Upload", '<input type="file">'),
        UI.formField("Permission Letter", '<input type="file">'),
        UI.formField("Team Members", '<input value="Aarav Mehta, Siya Shah, Kunal Patil, Riya Nair">', true)
      ]),
      UI.filterBar(UI.primaryBtn("Submit for Faculty Approval") + UI.ghostBtn("Save Draft"), "margin:16px 0 0")
    ].join(""), "margin-top:18px");

    return filters + `<div class="grid cols-2">${card1}${card2}</div>` + createForm;
  },

  eventDetails() {
    const tabsHtml = UI.tabs(["Overview", "Participants", "Gallery", "Feedback"], 0);

    const overview = UI.card([
      UI.sectionHead("TechVerse Hackathon 2026", "Breadcrumb: Events & Activities / TechVerse Hackathon / Overview", UI.statusBadge("Faculty review", "amber")),
      UI.miniStats([["Registrations", "318"], ["Target", "420"], ["Feedback goal", "4.6/5"]]),
      UI.workflow([
        ["Proposal", "Uploaded v3", "done"], ["Budget", "Clarification", "current"],
        ["Venue", "Reserved"],              ["Post-event", "Report"]
      ]),
      UI.sectionHead("Participant snapshot", "Live analytics will fill as check-ins and feedback arrive."),
      UI.dataTable(
        ["Name", "Department", "Status", "Feedback"],
        [
          ["Nisha Jain", "Computer", UI.statusBadge("Checked in", "green"), "4.8"],
          ["Yash Kulkarni", "AIML", UI.statusBadge("Registered"), "\u2014"],
          ["Sara Shaikh", "IT", UI.statusBadge("Checked in", "green"), "4.7"]
        ]
      )
    ].join("").replace("</div><div class=\"section-head\"", '</div><div class="section-head" style="margin-top:20px"'));

    const gallery = UI.card([
      UI.sectionHead("Gallery uploader", "Photos power reports and event archive."),
      UI.placeholderState("\u{1F5BC}\uFE0F", "No photos uploaded yet", "After the event, drag images here to attach them to the faculty report.", UI.primaryBtn("Upload Photos"))
    ].join(""));

    return tabsHtml + `<div class="grid main-layout">${overview}${gallery}</div>`;
  },

  budget() {
    const metrics = UI.metricRow([
      { label: "Approved budget", value: "\u20B95.2L", trend: "7 events", icon: "\u2705" },
      { label: "Spent budget", value: "\u20B93.8L", trend: "73% utilized", icon: "\u{1F4B3}" },
      { label: "Remaining", value: "\u20B91.4L", trend: "Healthy reserve", icon: "\u{1F4C8}" }
    ], 3);

    const expenses = UI.card([
      UI.sectionHead("Expense proofs", "Filter by logistics, decor, guests, certificates, food, and travel.", UI.ghostBtn("Upload Bill")),
      UI.dataTable(
        ["Expense", "Category", "Amount", "Status"],
        [
          ["Stage LEDs invoice", "Decor", "\u20B922,000", UI.statusBadge("Verified", "green")],
          ["Speaker travel", "Guests", "\u20B915,800", UI.statusBadge("Needs bill", "amber")],
          ["Registration kits", "Logistics", "\u20B931,400", UI.statusBadge("Faculty review")]
        ]
      )
    ].join(""));

    const requestForm = UI.card([
      UI.sectionHead("Request additional budget", "Projection goes to faculty with audit trail."),
      UI.formGrid([
        UI.formField("Reason", '<textarea>Additional cloud credits and refreshments due to 40% higher registrations than estimated.</textarea>', true),
        UI.formField("Projected Cost", '<input value="\u20B928,000">'),
        UI.formField("Needed By", '<input type="date" value="2026-08-01">')
      ]),
      UI.filterBar(UI.primaryBtn("Submit Request") + UI.ghostBtn("Generate Financial Report"), "margin-top:16px")
    ].join(""));

    return metrics + `<div class="grid main-layout" style="margin-top:18px;">${expenses}${requestForm}</div>`;
  },

  team() {
    const todo = UI.taskCard("Confirm guest travel", "Assigned to Riya \u2022 Due 30 Jun", UI.statusBadge("High", "amber")) +
                 UI.taskCard("Print volunteer badges", "Assigned to Kunal \u2022 Due 5 Jul", UI.statusBadge("Normal"));
    const inProgress = UI.taskCard("Faculty safety checklist", "Assigned to Aarav \u2022 65% complete", UI.progressBar("65%"));
    const done = UI.taskCard("Venue booking", "Completed by Siya", UI.statusBadge("Done", "green")) +
                 UI.taskCard("Sponsor logo pack", "Completed by Om", UI.statusBadge("Done", "green"));

    const kanban = `<div class="kanban">${UI.kanbanColumn("To-do", todo)}${UI.kanbanColumn("In-progress", inProgress)}${UI.kanbanColumn("Done", done)}</div>`;

    const attendance = UI.card([
      UI.sectionHead("Meeting attendance", "Tracks participation for forum members and volunteers.", UI.ghostBtn("Mark Attendance")),
      UI.dataTable(
        ["Member", "Role", "Meetings", "Event Hours"],
        [
          ["Aarav Mehta", "Technical Lead", "8/9", "34h"],
          ["Riya Nair", "Sponsorship", "9/9", "29h"],
          ["Kunal Patil", "Logistics", "7/9", "31h"]
        ]
      )
    ].join(""), "margin-top:18px");

    return kanban + attendance;
  },

  documents() {
    const docs = UI.card([
      UI.sectionHead("Permissions & documents", "Version-controlled proposals, permissions, certificates, and faculty comments.", UI.primaryBtn("Upload Document")),
      UI.list([
        UI.listItem("TechVerse Proposal_v3.pdf", "Faculty requested clearer risk mitigation wording.", "Changes suggested", "amber"),
        UI.listItem("Auditorium Permission Letter", "Final approved by Principal Office.", "Approved", "green"),
        UI.listItem("Participation Certificates", "Template waiting for faculty signature.", "Pending")
      ])
    ].join(""));

    const thread = UI.card([
      UI.sectionHead("Comment thread", "Document discussion with real-time approval updates."),
      UI.list([
        UI.bubble("<strong>Prof. Deshmukh:</strong> Please add emergency contact protocol before principal review."),
        UI.bubble("Updated in v3 and tagged logistics lead.", true),
        UI.bubble("<strong>Principal Office:</strong> Approved once faculty confirms final version.")
      ])
    ].join(""));

    return `<div class="grid main-layout">${docs}${thread}</div>`;
  },

  sponsors() {
    const leads = UI.card([
      UI.sectionHead("Sponsorship leads", "Track deal amount, benefits, contacts, and CSR summary.", UI.primaryBtn("Add Lead")),
      UI.dataTable(
        ["Sponsor", "Amount", "Benefit", "Status"],
        [
          ["BluePeak Cloud", "\u20B975,000", "Title sponsor", UI.statusBadge("Confirmed", "green")],
          ["Cafe Circle", "\u20B918,000", "Food partner", UI.statusBadge("Negotiating", "amber")]
        ]
      )
    ].join(""));

    const guests = UI.card([
      UI.sectionHead("Guests", "Invite, confirm, and auto-generate thank-you letters.", UI.ghostBtn("Generate Letters")),
      UI.dataTable(
        ["Name", "Role", "Event", "Status"],
        [
          ["Dr. Kavita Rao", "Keynote Speaker", "TechVerse", UI.statusBadge("Confirmed", "green")],
          ["Mr. Aman Sethi", "Jury", "Hackathon", UI.statusBadge("Invited")]
        ]
      )
    ].join(""));

    return `<div class="grid cols-2">${leads}${guests}</div>`;
  },

  reports() {
    const aiReport = UI.card([
      UI.sectionHead("AI-assisted post-event report", "Auto-generates attendance, budget, feedback, photos, and annual summary views.", UI.primaryBtn("Generate Report")),
      UI.placeholderState("\u{1F9E0}", "Generating annual summary preview", "Combining forum activities, budget proofs, participant feedback, and sponsorship outcomes.", UI.skeleton())
    ].join(""));

    const analytics = UI.card([
      UI.sectionHead("Analytics snapshot", "Downloadable for faculty or principal review."),
      UI.miniStats([["Avg feedback", "4.62"], ["Budget variance", "-6%"], ["Reports shared", "12"]])
    ].join(""));

    return `<div class="grid main-layout">${aiReport}${analytics}</div>`;
  },

  communication() {
    const hub = UI.card([
      UI.sectionHead("Communication Hub", "Forum \u2194 Faculty / Principal channels.",
        UI.filterBar(UI.ghostBtn("Quick Call") + UI.ghostBtn("Message"))),
      UI.tabs(["Event Queries", "Budget Approval", "Documentation"], 0),
      UI.list([
        UI.bubble("<strong>Faculty:</strong> Can you confirm if the auditorium setup needs livestream support?"),
        UI.bubble("Yes, 2-camera livestream requested. Vendor quote uploaded in budget proofs.", true),
        UI.bubble("<strong>Principal Office:</strong> Final approval can proceed after safety checklist is marked done.")
      ])
    ].join(""));

    const bot = UI.card([
      UI.sectionHead("AI event bot", "Query solver for workflows and status checks."),
      UI.bubble("How to request budget?", true),
      UI.bubble("Open Budget & Finance \u2192 Request Additional Budget, add projected cost, attach proof, then submit for faculty review.")
    ].join(""));

    return `<div class="grid main-layout">${hub}${bot}</div>`;
  },

  settings() {
    const profile = UI.card([
      UI.sectionHead("Forum profile", "Manage forum name, members, logo, ERP connection, and notifications."),
      UI.formGrid([
        UI.formField("Forum Name", '<input value="Computer Engineering Student Association">'),
        UI.formField("Forum Logo", '<input type="file">'),
        UI.formField("ERP Status", "<select><option>Connected</option><option>Disconnected</option></select>"),
        UI.formField("Notification Mode", "<select><option>Email + In-app</option><option>In-app only</option></select>")
      ])
    ].join(""));

    const access = UI.card(
      UI.placeholderState("\u{1F510}", "Role access is enforced", "Organizer modules do not expose final approvals, user access, or college-wide budget allocation.", UI.ghostBtn("View role matrix"))
    );

    return `<div class="grid cols-2">${profile}${access}</div>`;
  },

  facultyDashboard() {
    const metrics = UI.metricRow([
      { label: "Pending approvals", value: "23", trend: "8 budget requests", icon: "\u{1F555}" },
      { label: "Upcoming events", value: "41", trend: "Next 60 days", icon: "\u{1F4C6}" },
      { label: "Active forums", value: "16", trend: "Across departments", icon: "\u{1F3DB}\uFE0F" },
      { label: "Expense alerts", value: "6", trend: "Needs review", icon: "\u26A0\uFE0F", trendStyle: "amber" }
    ]);

    const queue = UI.card([
      UI.sectionHead("Approvals & feedback queue", "Review proposals and budget requests from multiple forums."),
      UI.list([
        UI.approvalCard("TechVerse Hackathon", "Computer Engineering \u2022 \u20B985,000 \u2022 420 participants", "Budget review", "amber",
          UI.primaryBtn("Approve") + UI.ghostBtn("Request changes") + UI.ghostBtn("Chat organizer")),
        UI.approvalCard("Industrial Visit: Hinjewadi", "IT Department \u2022 Safety checklist pending", "Blocked", "red",
          UI.ghostBtn("Reject with comment") + UI.ghostBtn("Open documents"))
      ])
    ].join(""));

    const trend = UI.card([
      UI.sectionHead("Participation trend", "Department activity pulse."),
      UI.barChart([
        ["70%", "64%", "Comp"], ["52%", "58%", "IT"],
        ["82%", "74%", "AIML"], ["42%", "51%", "ENTC"]
      ], { height: "240px", cols: 4 })
    ].join(""));

    return metrics + `<div class="grid main-layout" style="margin-top:18px;">${queue}${trend}</div>`;
  },

  facultyApprovals() {
    return UI.card([
      UI.sectionHead("Proposal review workspace", "Approve/reject with comments and document annotations.", UI.statusBadge("4 new today")),
      UI.dataTable(
        ["Forum", "Event", "Requested", "Stage", "Action"],
        [
          ["CESA", "TechVerse Hackathon", "\u20B985,000", UI.statusBadge("Budget", "amber"), UI.ghostBtn("Review")],
          ["NSS", "Blood Donation Camp", "\u20B922,000", UI.statusBadge("Ready", "green"), UI.primaryBtn("Approve")],
          ["Cultural", "Freshers Night", "\u20B91.2L", UI.statusBadge("Missing file", "red"), UI.ghostBtn("Request changes")]
        ]
      )
    ].join(""));
  },

  facultyBudget() {
    const monitoring = UI.card([
      UI.sectionHead("Forum expense monitoring", "Real-time usage per forum."),
      UI.list([
        `<div class="list-item"><div><strong>CESA</strong><p>\u20B93.8L spent of \u20B95.2L</p>${UI.progressBar("73%")}</div>${UI.statusBadge("On track", "green")}</div>`,
        `<div class="list-item"><div><strong>Cultural Forum</strong><p>\u20B97.9L spent of \u20B98.1L</p>${UI.progressBar("97%")}</div>${UI.statusBadge("Near limit", "amber")}</div>`
      ])
    ].join(""));

    const empty = UI.card(
      UI.placeholderState("\u{1F4ED}", "No unresolved finance reports", "Every submitted report for this week has either been approved or sent back with comments.")
    );

    return `<div class="grid cols-2">${monitoring}${empty}</div>`;
  },

  adminOverview() {
    const metrics = UI.metricRow([
      { label: "Approved events", value: "126", trend: "College-wide", icon: "\u{1F3EB}" },
      { label: "Total budget spent", value: "\u20B942.7L", trend: "64% annual usage", icon: "\u{1F4BC}" },
      { label: "CSR & sponsors", value: "\u20B911.4L", trend: "18 partners", icon: "\u{1F310}" },
      { label: "Users managed", value: "2,840", trend: "9 role groups", icon: "\u{1F511}" }
    ]);

    const calendar = UI.card([
      UI.sectionHead("Cross-department event calendar", "Principal/admin visibility across departments and approval stages.", UI.primaryBtn("Generate Annual Report")),
      UI.dataTable(
        ["Date", "Department", "Event", "Final status"],
        [
          ["12 Aug", "Computer", "TechVerse Hackathon", UI.statusBadge("Awaiting final", "amber")],
          ["18 Aug", "NSS", "Blood Donation Camp", UI.statusBadge("Approved", "green")],
          ["27 Aug", "Placement Cell", "Industry Connect", UI.statusBadge("Faculty approved")]
        ]
      )
    ].join(""));

    const funds = UI.card([
      UI.sectionHead("Funds distribution", "Budget split by department."),
      UI.barChart([
        ["88%", "42%", "Comp"], ["70%", "34%", "Cult"],
        ["51%", "28%", "NSS"],  ["60%", "47%", "Sports"],
        ["44%", "39%", "Place"]
      ], { height: "240px", cols: 5 })
    ].join(""));

    return metrics + `<div class="grid main-layout" style="margin-top:18px;">${calendar}${funds}</div>`;
  },

  adminAnalytics() {
    const analytics = UI.card([
      UI.sectionHead("Analytics dashboard", "Funds spent, participation trends, sponsorship, and compliance readiness."),
      UI.miniStats([["Participation", "38.4K"], ["Satisfaction", "4.55"], ["Compliance", "97%"]])
    ].join(""));

    const queue = UI.card([
      UI.sectionHead("Final approval queue", "Principal-level approval or rejection."),
      UI.list([
        UI.listItem("Freshers Night budget exception", "Faculty approved, exceeds department cap by \u20B938,000.", "Decision", "amber")
      ]),
      UI.filterBar(UI.primaryBtn("Approve Final") + UI.ghostBtn("Reject with Comment"))
    ].join(""));

    return `<div class="grid cols-2">${analytics}${queue}</div>`;
  },

  adminUsers() {
    return UI.card([
      UI.sectionHead("User management", "Manage access and permissions for organizers, faculty heads, principal office, and college management.", UI.primaryBtn("Invite User")),
      UI.dataTable(
        ["User", "Role", "Scope", "Status"],
        [
          ["Prof. M. Deshmukh", "Faculty Head", "Computer Department", UI.statusBadge("Active", "green")],
          ["Aarav Mehta", "Organizer", "CESA Forum", UI.statusBadge("Active", "green")],
          ["Principal Office", "Admin", "All Departments", UI.statusBadge("Active", "green")]
        ]
      )
    ].join(""));
  },

  mobile() {
    const features = UI.card([
      UI.sectionHead("Responsive organizer mobile prototype", "Condensed dashboard, bottom navigation, event cards, document alerts, and AI assistant access."),
      UI.list([
        UI.listItem("Mobile-first cards", "Critical metrics collapse into thumb-friendly stacked cards.", "Ready", "green"),
        UI.listItem("Approval timeline", "Workflow remains visible without horizontal scrolling.", "Ready", "green"),
        UI.listItem("Offline draft hint", "Event form can show saved draft state for spotty campus networks.", "Prototype")
      ])
    ].join(""));

    const phone = `<div class="phone-wrap"><div class="phone">
      <div class="phone-notch"></div>
      <div class="mobile-card"><span class="eyebrow">Good morning, CESA</span><h3 style="margin:6px 0 0;">3 approvals need attention</h3></div>
      <div class="grid cols-2" style="gap:10px;">
        <div class="mobile-card"><span class="eyebrow">Events</span><strong>18</strong></div>
        <div class="mobile-card"><span class="eyebrow">Budget left</span><strong>\u20B91.4L</strong></div>
      </div>
      <div class="mobile-card"><strong>TechVerse Hackathon</strong><p style="color:var(--muted); font-size:13px;">Faculty reviewing budget \u2022 420 expected</p>${UI.progressBar("48%")}</div>
      <div class="mobile-card"><strong>Upload missing bill</strong><p style="color:var(--muted); font-size:13px;">Speaker travel invoice due Friday.</p></div>
      <div class="mobile-nav"><div>Home</div><div>Events</div><div>Docs</div><div>AI</div></div>
    </div></div>`;

    return `<div class="grid main-layout">${features}${phone}</div>`;
  }
};

/* ─── Router / Navigation Logic ───────────────────────────── */

let activeRole = "organizer";
const sideNav = document.getElementById("sideNav");
const mobileNav = document.getElementById("mobileNav");
const pageTitleEl = document.getElementById("pageTitle");
const pageDescEl = document.getElementById("pageDesc");
const breadcrumbsEl = document.getElementById("breadcrumbs");
const screenContainer = document.getElementById("screenContainer");

function renderNav(role, targetScreen) {
  sideNav.innerHTML = "";
  mobileNav.innerHTML = "";
  NAV_ITEMS[role].forEach(([id, icon, title]) => {
    const btn = document.createElement("button");
    btn.className = "nav-btn";
    btn.dataset.screen = id;
    btn.innerHTML = `<span>${icon}</span><span>${title}</span>`;
    sideNav.appendChild(btn);

    const opt = document.createElement("option");
    opt.value = id;
    opt.textContent = `${icon} ${title}`;
    mobileNav.appendChild(opt);
  });
  showScreen(targetScreen || NAV_ITEMS[role][0][0]);
}

function showScreen(id) {
  const renderer = SCREENS[id];
  if (renderer) {
    screenContainer.innerHTML = `<section class="screen active">${renderer()}</section>`;
    initTabListeners();
  }

  const navItem = NAV_ITEMS[activeRole].find(item => item[0] === id) ||
                  NAV_ITEMS.organizer.find(item => item[0] === id) ||
                  NAV_ITEMS[activeRole][0];
  document.querySelectorAll(".nav-btn").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.screen === id));
  mobileNav.value = id;
  pageTitleEl.textContent = navItem[2];
  pageDescEl.textContent = navItem[3];
  breadcrumbsEl.textContent = `CampusVerse / ${ROLE_LABELS[activeRole]} / ${navItem[2]}`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initTabListeners() {
  document.querySelectorAll(".tab").forEach(tab =>
    tab.addEventListener("click", () => {
      tab.parentElement.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
      tab.classList.add("active");
    })
  );
}

/* ─── Event Binding ───────────────────────────────────────── */

document.querySelectorAll(".role-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activeRole = btn.dataset.role;
    document.querySelectorAll(".role-btn").forEach(roleBtn =>
      roleBtn.classList.toggle("active", roleBtn === btn));
    renderNav(activeRole);
  });
});

document.addEventListener("click", event => {
  const target = event.target.closest("[data-screen]");
  if (!target) return;
  showScreen(target.dataset.screen);
});

mobileNav.addEventListener("change", event => showScreen(event.target.value));

/* ─── Init ────────────────────────────────────────────────── */

renderNav(activeRole, "dashboard");
