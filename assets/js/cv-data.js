/**
 * cv-data.js — Edit this file to update your CV page.
 *
 * Every section is an array of objects.
 * Add, remove, or edit entries freely — the page re-renders automatically.
 * Fields marked "(optional)" can be omitted or set to null / [].
 */

const CV = {

  // ── PROFILE ──────────────────────────────────────────────────────────────
  profile: {
    name:        "Rongjun Ye",
    title:       "Undergraduate Student - Data Science & Analytics",
    affiliation: "The Hong Kong Polytechnic University",
    contact: [
      "rongjun.ye@connect.polyu.hk",
    ],
    links: [
      "github.com/ericyerongjun",
      "linkedin.com/in/rongjun-ye-814453331",
      "kaggle.com/rongjunye",
      "scholar.google.com/citations?user=_vqwyT8AAAAJ",
    ],
  },

  // ── EDUCATION ────────────────────────────────────────────────────────────
  education: [
    {
      degree:   "Bachelor of Science (Data Science and Analytics)",
      school:   "The Hong Kong Polytechnic University",
      location: "Hong Kong",
      period:   "Aug 2024 – May 2027 (Early Graduation)",
      gpa:      "GPA: 3.73/4.3",
    },
  ],

  // ── ADVISORS ─────────────────────────────────────────────────────────────
  // Names, titles, and interests follow each professor's PolyU staff page.
  advisors: [
    {
      role: "Academic advisor",
      name: "Prof. Xiaoqi Yang",
      affiliation: "Professor, Department of Applied Mathematics",
      url: "https://www.polyu.edu.hk/ama/people/academic-staff/prof-yang-xiaoqi/",
      site: "https://www.polyu.edu.hk/ama/profile/xqyang/",
      interests: ["Mathematical optimization", "Vector optimization", "Variational analysis", "Financial optimization"],
    },
    {
      role: "Academic advisor",
      name: "Prof. Binyan Jiang",
      affiliation: "Associate Head (Teaching) and Professor, Department of Data Science and Artificial Intelligence",
      url: "https://www.polyu.edu.hk/dsai/people/academic-staff/jiangbinyan/",
      site: "https://sites.google.com/site/binyanj",
      interests: ["High-dimensional data analysis", "Network data analysis"],
    },
    {
      role: "Capstone supervisor",
      name: "Prof. Korris Chung Fu Lai",
      affiliation: "Associate Professor, Department of Data Science and Artificial Intelligence",
      note: "Joint appointment with the Department of Computing",
      url: "https://www.polyu.edu.hk/comp/people/academic-staff/prof-chung-fu-lai-korris/",
      site: "https://web.comp.polyu.edu.hk/cskchung/",
      interests: ["Machine learning", "Artificial intelligence", "Data mining"],
    },
  ],

  // ── RESEARCH EXPERIENCE ──────────────────────────────────────────────────
  research: [
    {
      title:       "Student Research Assistant",
      lab:         "PolyU X AI Lab, The Hong Kong Polytechnic University",
      supervisor:  "Prof. Xiao Huang",
      supervisorUrl: "https://web.comp.polyu.edu.hk/xiaohuang/",
      period:      "Sep 2025 – Present",
      bullets: [],
    },
  ],

  // ── PROFESSIONAL EXPERIENCE ──────────────────────────────────────────────
  work: [
    {
      title:   "Analyst Programmer",
      company: "Hong Kong Monetary Authority (HKMA)",
      period:  "Aug 2025 – Sep 2025",
      note:    "Supervised by Wickson Hui · Resigned to continue study",
      bullets: [],
    },
  ],

  // ── HONORS & AWARDS ──────────────────────────────────────────────────────
  honors: [
    {
      year:   "2024/25",
      award:  "Dean's Honours List",
      issuer: "The Hong Kong Polytechnic University",
      badge:  "Academic Excellence",
    },
    {
      year:   "2024",
      award:  "Full Entry Scholarship",
      issuer: "The Hong Kong Polytechnic University",
      badge:  "Scholarship",
    },
    {
      year:   "2024",
      award:  "Student Support Scholarship",
      issuer: "The Hong Kong Polytechnic University",
      badge:  "Scholarship",
    },
    {
      year:   "2024",
      award:  "Department of Applied Mathematics Scholar",
      issuer: "Department of Applied Mathematics, The Hong Kong Polytechnic University",
      badge:  "Scholarship",
    },
    {
      year:   "2024",
      award:  "PolyU Scholar",
      issuer: "The Hong Kong Polytechnic University",
      badge:  "Scholarship",
    },
  ],

  // ── PUBLICATIONS ─────────────────────────────────────────────────────────
  publications: [
    {
      title:   "Slides2MindMap: Reconstructing Cognitively Efficient Knowledge Hierarchies from Lecture Slides",
      authors: "Yuzhi Wang, **Rongjun Ye**, Shengyuan Chen, Huachi Zhou, Jiaqi Bai, Chuang Zhou, Zhicong Hong, Xiao Huang",
      venue:   "arXiv preprint arXiv:2608.00610, Aug 2026",
      links: [
        { href: "https://arxiv.org/abs/2608.00610", label: "arXiv" },
      ],
    },
  ],

  // ── ACADEMIC SERVICE ────────────────────────────────────────────────────
  service: [
    {
      role:   "Reviewer",
      venue:  "ADMA 2026",
    },
    {
      role:   "Program Committee Member",
      venue:  "WSDM 2027",
    },
    {
      role:   "Program Committee Member",
      venue:  "DASFAA 2027",
    },
  ],

  skills: [],

  languages: [],

  // ── CV PDF ───────────────────────────────────────────────────────────────
  cvPdfPath: null,              // set to "assets/cv.pdf" once the PDF is uploaded
};


// ─── RENDERER (do not edit below this line) ──────────────────────────────────

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function linkify(str) {
  // escape first, then turn http URLs into links
  return escapeHtml(str).replace(
    /(https?:\/\/[^\s,]+)/g,
    '<a href="$1" target="_blank" rel="noopener" style="color:var(--brand);">$1</a>'
  );
}

function boldMe(str) {
  return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function svgIcon(d) {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('cv-root');
  if (!root) return;

  let html = '';

  // PDF action — rendered into the header slot when the page provides one
  const pdfIcon = svgIcon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>');
  const pdfSlot = document.getElementById('cv-download-slot');
  const pdfClass = pdfSlot ? 'hero-link' : 'btn-download';
  const pdfHtml = CV.cvPdfPath
    ? `<a href="${escapeHtml(CV.cvPdfPath)}" class="${pdfClass}" target="_blank" rel="noopener">${pdfIcon} <span>CV (PDF)</span></a>`
    : `<button type="button" class="${pdfClass}" id="download-generated-cv">${pdfIcon} <span>CV (PDF)</span></button>`;

  if (pdfSlot) {
    pdfSlot.innerHTML = pdfHtml;
  } else {
    html += `<div class="cv-top-actions">${pdfHtml}</div>`;
  }

  // ── Publications
  if (CV.publications.length) {
    html += `<section class="card cv-block" id="publications"><h2 class="section-title">📝 Publications</h2>`;
    CV.publications.forEach(p => {
      html += `
        <div class="cv-item">
          <div class="cv-item-main">
            <div class="cv-item-title">${boldMe(p.title)}</div>
            <div class="cv-item-sub">${boldMe(p.authors)}</div>
            <div class="cv-item-sub" style="font-style:italic;color:var(--brand);">${escapeHtml(p.venue)}</div>
            ${p.badge ? `<span class="honor-badge">${escapeHtml(p.badge)}</span>` : ''}
            ${p.desc ? `<div class="cv-item-desc">${escapeHtml(p.desc)}</div>` : ''}
            ${p.links && p.links.length ? `
              <div class="pub-links" style="margin-top:10px;">
                ${p.links.map(l => {
                  if (l.href) {
                    return `<a href="${escapeHtml(l.href)}" class="pub-link" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`;
                  }
                  return `<span class="pub-link btn-disabled" aria-disabled="true">${escapeHtml(l.label)}</span>`;
                }).join('')}
              </div>`
            : ''}
          </div>
        </div>`;
    });
    html += `</section>`;
  }

  // ── Academic service
  if (CV.service && CV.service.length) {
    html += `<section class="card cv-block" id="service"><h2 class="section-title">🤝 Academic Service</h2>`;
    CV.service.forEach(s => {
      html += `
        <div class="cv-item">
          <div class="cv-item-main">
            <div class="cv-item-title">${escapeHtml(s.role)}</div>
            <div class="cv-item-sub">${escapeHtml(s.venue)}</div>
          </div>
          ${s.period ? `<div class="cv-item-date">${escapeHtml(s.period)}</div>` : ''}
        </div>`;
    });
    html += `</section>`;
  }

  // ── Education
  if (CV.education.length) {
    html += `<section class="card cv-block" id="education"><h2 class="section-title">📖 Education</h2>`;
    CV.education.forEach(e => {
      html += `
        <div class="cv-item">
          <div class="cv-item-main">
            <div class="cv-item-title">${escapeHtml(e.degree)}</div>
            <div class="cv-item-sub">${escapeHtml(e.school)}${e.location ? ' — ' + escapeHtml(e.location) : ''}</div>
            ${e.gpa ? `<div style="font-size:13px;font-weight:600;color:var(--brand);margin-top:3px;">${escapeHtml(e.gpa)}</div>` : ''}
            ${e.notes && e.notes.length ? `<ul class="cv-notes">${e.notes.map(n => `<li>${linkify(n)}</li>`).join('')}</ul>` : ''}
          </div>
          <div class="cv-item-date">${escapeHtml(e.period)}</div>
        </div>`;
    });
    html += `</section>`;
  }

  // ── Advisors
  if (CV.advisors && CV.advisors.length) {
    html += `<section class="card cv-block" id="advisors"><h2 class="section-title">🎓 Advisors</h2>`;
    CV.advisors.forEach(a => {
      const links = [
        a.url ? `<a href="${escapeHtml(a.url)}" class="proj-link" target="_blank" rel="noopener">Faculty page</a>` : '',
        a.site ? `<a href="${escapeHtml(a.site)}" class="proj-link" target="_blank" rel="noopener">Personal site</a>` : '',
      ].filter(Boolean).join('');
      html += `
        <div class="cv-item">
          <div class="cv-item-main">
            <div class="advisor-role">${escapeHtml(a.role)}</div>
            <div class="cv-item-title">${escapeHtml(a.name)}</div>
            <div class="cv-item-sub">${escapeHtml(a.affiliation)}</div>
            ${a.note ? `<div class="cv-item-sub">${escapeHtml(a.note)}</div>` : ''}
            ${links ? `<div class="proj-links" style="margin-top:6px;">${links}</div>` : ''}
            ${a.interests && a.interests.length ? `<div class="tag-group" style="margin-top:8px;">${a.interests.map(i => `<span class="tag-neutral">${escapeHtml(i)}</span>`).join('')}</div>` : ''}
          </div>
        </div>`;
    });
    html += `</section>`;
  }

  // ── Research
  if (CV.research.length) {
    html += `<section class="card cv-block" id="research-experience"><h2 class="section-title">🧪 Research Experience</h2>`;
    CV.research.forEach(r => {
      html += `
        <div class="cv-item">
          <div class="cv-item-main">
            <div class="cv-item-title">${escapeHtml(r.title)} — ${escapeHtml(r.lab)}</div>
            ${r.supervisor ? `<div class="cv-item-sub">Supervised by ${r.supervisorUrl ? `<a href="${escapeHtml(r.supervisorUrl)}" target="_blank" rel="noopener">${escapeHtml(r.supervisor)}</a>` : escapeHtml(r.supervisor)}</div>` : ''}
            ${r.mentors ? `<div class="cv-item-sub">Mentored by ${escapeHtml(r.mentors)}</div>` : ''}
            ${r.bullets && r.bullets.length ? `<ul class="cv-notes" style="margin-top:8px;">${r.bullets.map(b => `<li style="margin-bottom:5px;">${linkify(b)}</li>`).join('')}</ul>` : ''}
          </div>
          <div class="cv-item-date">${escapeHtml(r.period)}</div>
        </div>`;
    });
    html += `</section>`;
  }

  // ── Work
  if (CV.work && CV.work.length) {
    html += `<section class="card cv-block" id="professional-experience"><h2 class="section-title">💼 Professional Experience</h2>`;
    CV.work.forEach(w => {
      html += `
        <div class="cv-item">
          <div class="cv-item-main">
            <div class="cv-item-title">${escapeHtml(w.title)}</div>
            <div class="cv-item-sub">${escapeHtml(w.company)}</div>
            ${w.note ? `<div class="cv-item-sub" style="font-style:italic;">${escapeHtml(w.note)}</div>` : ''}
            ${w.bullets && w.bullets.length ? `<ul class="cv-notes" style="margin-top:8px;">${w.bullets.map(b => `<li style="margin-bottom:5px;">${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
          </div>
          <div class="cv-item-date">${escapeHtml(w.period)}</div>
        </div>`;
    });
    html += `</section>`;
  }

  // ── Honors
  if (CV.honors.length) {
    html += `<section class="card cv-block" id="honors"><h2 class="section-title">🎖 Honors &amp; Awards</h2>`;
    CV.honors.forEach(h => {
      html += `
        <div class="cv-item">
          <div class="cv-item-main">
            <div class="cv-item-title">${escapeHtml(h.award)}</div>
            <div class="cv-item-sub">${escapeHtml(h.issuer)}</div>
            ${h.badge ? `<span class="honor-badge">${escapeHtml(h.badge)}</span>` : ''}
          </div>
          <div class="cv-item-date">${escapeHtml(h.year)}</div>
        </div>`;
    });
    html += `</section>`;
  }

  // ── Skills
  if (CV.skills.length) {
    html += `<section class="card cv-block" id="technical-skills"><h2 class="section-title">🛠 Technical Skills</h2>`;
    CV.skills.forEach(s => {
      html += `
        <div style="margin-bottom:14px;">
          <div style="font-size:12px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:.6px;margin-bottom:8px;">${escapeHtml(s.category)}</div>
          <div class="tag-group">
            ${s.items.map(i => `<span class="tag-neutral">${escapeHtml(i)}</span>`).join('')}
          </div>
        </div>`;
    });
    html += `</section>`;
  }

  // ── Languages
  if (CV.languages.length) {
    html += `
      <section class="card cv-block" id="languages"><h2 class="section-title">🌐 Languages</h2>
      <div class="tag-group">
        ${CV.languages.map(l => `<span class="tag-neutral">${escapeHtml(l.lang)} <span style="color:var(--text-muted);font-size:12px;">(${escapeHtml(l.level)})</span></span>`).join('')}
      </div></section>`;
  }

  root.innerHTML = html;

  const generatedCvButton = document.getElementById('download-generated-cv');
  if (generatedCvButton) {
    generatedCvButton.addEventListener('click', () => {
      const label = generatedCvButton.querySelector('span');
      const originalLabel = label ? label.textContent : 'Open PDF';

      generatedCvButton.disabled = true;
      generatedCvButton.classList.add('is-loading');
      if (label) label.textContent = 'Opening...';

      try {
        if (!window.CVPdfGenerator) {
          throw new Error('CV PDF generator is not loaded.');
        }
        window.CVPdfGenerator.openPreview(CV);
      } catch (error) {
        console.error(error);
        alert('Unable to open the CV PDF preview. Please allow popups and try again.');
      } finally {
        generatedCvButton.disabled = false;
        generatedCvButton.classList.remove('is-loading');
        if (label) label.textContent = originalLabel;
      }
    });
  }
});
