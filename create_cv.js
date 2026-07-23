import fs from "node:fs";
import path from "node:path";
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
  convertInchesToTwip,
} from "docx";

const outputPath = process.argv[2];
if (!outputPath) {
  throw new Error("Usage: node create_cv.js /absolute/path/output.docx");
}
fs.mkdirSync(path.dirname(outputPath), { recursive: true });

const T = String.raw;

const palette = {
  dark: "1F2933",     // near-black slate for name and body headings
  body: "333F48",     // body text
  accent: "2F5D5A",   // restrained deep teal (single accent)
  light: "6B7280",    // muted gray for meta lines
};

const font = {
  ascii: "Calibri",
  hAnsi: "Calibri",
  cs: "Calibri",
  eastAsia: "SimSun",
};

const run = (text, options = {}) =>
  new TextRun({ text, font, size: 21, color: palette.body, ...options });

const para = (children, options = {}) =>
  new Paragraph({
    spacing: { after: 60, line: 264 },
    ...options,
    children: Array.isArray(children) ? children : [children],
  });

// ---- Header block ----
const name = para(run("Samnan Siddique", { bold: true, size: 44, color: palette.dark }), {
  alignment: AlignmentType.CENTER,
  spacing: { after: 40 },
});

const headline = para(
  run("Full-Stack Developer & Co-Founder", { bold: true, size: 24, color: palette.accent }),
  { alignment: AlignmentType.CENTER, spacing: { after: 80 } },
);

const sep = run("  ·  ", { color: palette.light });
const contact = para(
  [
    run("Kathmandu, Nepal (open to remote worldwide)", { color: palette.light, size: 19 }),
    sep,
    run("samnan@everlabsglobal.com", { color: palette.light, size: 19 }),
    sep,
    run("+977 9840273029", { color: palette.light, size: 19 }),
  ],
  { alignment: AlignmentType.CENTER, spacing: { after: 40 } },
);

const link = (text, url) =>
  new ExternalHyperlink({
    link: url,
    children: [run(text, { style: "Hyperlink", color: palette.accent, size: 19 })],
  });

const links = para(
  [
    link("Portfolio", "https://x0samnan-portfolio.vercel.app/"),
    sep,
    link("GitHub", "https://github.com/x0samnan"),
    sep,
    link("LinkedIn", "https://www.linkedin.com/in/x0samnan/"),
    sep,
    run("Open to: full-time roles, freelance projects, collaborations", { color: palette.light, size: 19 }),
  ],
  { alignment: AlignmentType.CENTER, spacing: { after: 160 } },
);

// ---- Section helpers ----
const sectionHeading = (text) =>
  para(run(text.toUpperCase(), { bold: true, size: 22, color: palette.accent }), {
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 200, after: 80 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, color: "C9D6D4", space: 4 },
    },
  });

const RIGHT_TAB = convertInchesToTwip(6.5);

const jobTitle = (title, dates) =>
  para(
    [
      run(title, { bold: true, size: 22, color: palette.dark }),
      run("\t" + dates, { size: 20, color: palette.light, italics: true }),
    ],
    {
      tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB }],
      spacing: { before: 100, after: 20 },
    },
  );

const bullet = (text, options = {}) =>
  para(run(text), {
    bullet: { level: 0 },
    spacing: { after: 40, line: 264 },
    ...options,
  });

const stackLine = (text) =>
  para([run("Stack: ", { bold: true, size: 19, color: palette.light }), run(text, { size: 19, color: palette.light })], {
    spacing: { after: 100 },
  });

// ---- Experience data ----
const experience = [
  {
    title: T`Managing Director & Co-Founder — Everlabs Global`,
    dates: T`Jul 2025 – Present`,
    bullets: [
      T`Co-founded a tech and creative agency acting as a one-stop growth partner for global clients`,
      T`Delivered 50+ projects spanning web engineering, AI-powered automation, and video/creative production`,
      T`Scaled and led a remote-native team across engineering and creative functions`,
    ],
    stack: T`Next.js, React, Node.js, AI Automation, AWS, Tailwind CSS`,
  },
  {
    title: T`Co-Founder & Head of Operations — Revup Agency`,
    dates: T`Jun 2023 – Jun 2025`,
    bullets: [
      T`Ran operations and delivery for a remote digital agency for 2 years`,
      T`Managed end-to-end project delivery and client relationships across the full engagement lifecycle`,
      T`Built systems and workflows enabling remote asynchronous collaboration`,
    ],
    stack: T`React, Node.js, MongoDB, Firebase, automation tooling`,
  },
  {
    title: T`Full Stack Engineer Intern — Beamlab`,
    dates: T`Nov 2024 – May 2025`,
    bullets: [
      T`Implemented REST APIs documented in Postman collections`,
      T`Migrated a legacy WordPress site to a modern Next.js application`,
      T`Collaborated in an agile team of 5 developers`,
    ],
    stack: T`React, Node.js, Vite, JavaScript, Tailwind CSS, AWS`,
  },
  {
    title: T`Full Stack Engineer — Shivam Group Nepal`,
    dates: T`Sep 2020 – Oct 2021`,
    bullets: [
      T`Built and delivered 12 client websites and applications across fintech, e-commerce, and internal operations`,
      T`Improved test coverage and reduced bug regressions across the codebase`,
      T`Mentored junior developers and established code review practices`,
    ],
    stack: T`React, Node.js, MongoDB, Express, Firebase, AWS`,
  },
];

// ---- Education data ----
const education = [
  {
    title: T`Bachelor's Degree — IU International University of Applied Sciences, Berlin, Germany`,
    dates: T`Graduated October 2025`,
    detail: T`Completed via international academic transfer, with cross-cultural project work.`,
  },
  {
    title: T`Bachelor's Coursework (credits transferred to IU) — Presidency University, Bangalore, India`,
    dates: T`2021 – 2024`,
    detail: null,
  },
  {
    title: T`High School Diploma, Mathematics & Computer Science — Kendriya Vidyalaya, Kathmandu, Nepal`,
    dates: T`Apr 2019 – Mar 2021`,
    detail: null,
  },
];

// ---- Skills data ----
const skills = [
  [T`Frontend:`, T`React, Next.js, TypeScript, JavaScript, Tailwind CSS, Vite`],
  [T`Backend:`, T`Node.js, Express, REST API design, Python`],
  [T`Data & Infrastructure:`, T`PostgreSQL, MongoDB, Firebase, AWS, Docker`],
  [T`AI & Automation:`, T`n8n, Neural Networks, TensorFlow, Keras`],
  [T`Tools & Practices:`, T`Git/GitHub, Agile, Postman, basic Solidity/Web3`],
  [T`Leadership:`, T`Founder/operator experience, remote team leadership, client delivery, mentoring`],
];

// ---- Projects data ----
const projects = [
  [T`Developer Portfolio`, T` — TypeScript, React, Vite, Tailwind CSS. Responsive personal portfolio site (4 stars on GitHub).`],
  [T`CC Fraud Detection`, T` — Python machine learning model (pandas, numpy, Jupyter) classifying fraudulent credit-card transactions (2 stars).`],
  [T`WeatherAppReact`, T` — React weather app built on the OpenWeather API covering 200,000+ cities (2 stars).`],
  [T`CodeQueryAI`, T` — AI coding-assistant web app with a Node.js backend and OpenAI model integration.`],
  [T`TwitterWeatherBot`, T` — Python bot tweeting live weather updates via OpenWeather and Twitter APIs.`],
  [T`BasicStorageWeb3`, T` — First Solidity smart contract, tested on the Goerli testnet.`],
];

// ---- Assemble ----
const children = [name, headline, contact, links];

// Summary
children.push(sectionHeading("Summary"));
children.push(
  para(
    run(
      T`Full-stack developer and agency co-founder with roots in open source and hands-on experience helping startups and established companies scale their applications. Co-founder of Everlabs Global, a tech and creative agency delivering engineering, AI-powered automation, and creative direction for global clients. Recent graduate (October 2025) combining founder/operator experience with production engineering across React, Next.js, and Node.js.`,
    ),
    { spacing: { after: 80 } },
  ),
);

// Experience
children.push(sectionHeading("Experience"));
for (const job of experience) {
  children.push(jobTitle(job.title, job.dates));
  for (const b of job.bullets) children.push(bullet(b));
  children.push(stackLine(job.stack));
}

// Education
children.push(sectionHeading("Education"));
for (const entry of education) {
  children.push(jobTitle(entry.title, entry.dates));
  if (entry.detail) {
    children.push(para(run(entry.detail, { size: 20 }), { spacing: { after: 80 } }));
  }
}

// Skills
children.push(sectionHeading("Skills"));
for (const [label, items] of skills) {
  children.push(
    para([run(label + " ", { bold: true, color: palette.dark }), run(items)], {
      bullet: { level: 0 },
      spacing: { after: 40 },
    }),
  );
}

// Projects
children.push(sectionHeading("Selected Projects"));
for (const [projName, desc] of projects) {
  children.push(
    para([run(projName, { bold: true, color: palette.dark }), run(desc)], {
      bullet: { level: 0 },
      spacing: { after: 40 },
    }),
  );
}

// Certifications
children.push(sectionHeading("Certifications"));
children.push(bullet(T`Goldman Sachs Virtual Experience Program`));
children.push(bullet(T`JPMorgan Chase Virtual Experience Program`));

const doc = new Document({
  features: { updateFields: false },
  sections: [
    {
      properties: {
        page: {
          margin: {
            top: convertInchesToTwip(0.7),
            bottom: convertInchesToTwip(0.7),
            left: convertInchesToTwip(1),
            right: convertInchesToTwip(1),
          },
        },
      },
      children,
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(outputPath, buffer);
