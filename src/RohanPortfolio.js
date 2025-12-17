import React from "react";

// Single-file React portfolio component
// Tailwind CSS utility classes used. Put this file in src/components/ and
// place the assets in public/assets/ or import them properly.

export default function RohanPortfolio() {
  // Replace asset paths if necessary. I used the uploaded files as examples.
  const assets = {
    avatar: "/assets/photo.png", // put your profile photo here (or import)
    resume: "/assets/resume_rohan.pdf", // resume PDF
    certDelphi: "/assets/delphi_certificate.png",
    certKhivraj: "/assets/khivraj_certificate.png",
    codolio: "/assets/codolio_screenshot.png",
  };

  const contact = {
    name: "Rohan K",
    title: "B.E. Mechatronics — Frontend Portfolio",
    email: "rohan12.official@gmail.com",
    phone: "+91 63806 45667",
    linkedin: "https://www.linkedin.com/in/ROHAN.K",
    leetcode: "https://leetcode.com/u/rohan_k12/",
    codolioProfile: "https://codolio.com/profile/rohan_k",
    location: "Kancheepuram, India",
  };

  const education = [
    {
      degree: "B.E. Mechatronics",
      school: "Sathyabama University",
      timeframe: "2024 - Present",
      gpa: "7.03 / 10",
    },
    {
      degree: "SSCE (HSC)",
      school: "Velammal Vidhyashram Padappai",
      timeframe: "2022 - 2023",
      score: "76%",
    },
  ];

  const skills = ["Autocad", "SolidWorks", "Python", "Typewriting", "HTML", "CSS", "React"];

  const internships = [
    {
      company: "Delphi - TVS Technologies",
      role: "Intern (Mechanical / Controls)",
      timeframe: "28 May 2025 — 12 Jun 2025",
      note: "Worked on hands-on industry tasks; certificate available.",
      image: assets.certDelphi,
    },
    {
      company: "Khivraj Motors Private Limited (Maruti Service)",
      role: "Service Department Intern",
      timeframe: "24 Dec 2024 — 08 Jan 2025",
      note: "Exposure to vehicle servicing & shop-floor processes.",
      image: assets.certKhivraj,
    },
  ];

  const codolio = {
    totalQuestions: 329,
    totalActiveDays: 226,
    contests: 27,
    codechefSolved: 255,
    dsa: { easy: 28, medium: 38, hard: 6 },
    rating: 1630,
    profileLink: contact.codolioProfile,
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column - profile card */}
        <aside className="bg-gray-800 rounded-2xl p-6 md:col-span-1 shadow-lg">
          <div className="flex flex-col items-center text-center">
            <img
              src={assets.avatar}
              alt="Rohan"
              className="w-36 h-36 rounded-full object-cover ring-4 ring-indigo-600/40 mb-4"
            />
            <h1 className="text-2xl font-bold">{contact.name}</h1>
            <p className="text-sm text-gray-300 mt-1">{contact.title}</p>
            <div className="mt-4 text-left w-full">
              <h3 className="text-sm text-gray-400 uppercase tracking-wide">Contact</h3>
              <p className="mt-2 text-sm">{contact.email}</p>
              <p className="text-sm">{contact.phone}</p>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className="text-sm block mt-1 text-indigo-300 underline">LinkedIn</a>
              <a href={contact.leetcode} target="_blank" rel="noreferrer" className="text-sm block mt-1 text-indigo-300 underline">LeetCode</a>
              <a href={contact.codolioProfile} target="_blank" rel="noreferrer" className="text-sm block mt-1 text-indigo-300 underline">Codolio</a>
              <p className="text-xs text-gray-400 mt-3">{contact.location}</p>
            </div>

            <div className="mt-6 w-full">
              <a href={assets.resume} className="inline-block w-full text-center bg-indigo-600 hover:bg-indigo-500 rounded-lg py-2 font-semibold">Download Resume</a>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm text-gray-400 uppercase">Skills</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="bg-gray-700 px-3 py-1 rounded-full text-xs">{s}</span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm text-gray-400 uppercase">Education</h4>
            <ul className="mt-3 text-sm space-y-3">
              {education.map((e) => (
                <li key={e.degree}>
                  <div className="font-semibold">{e.degree}</div>
                  <div className="text-xs text-gray-400">{e.school} • {e.timeframe}</div>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Middle column - main content */}
        <main className="md:col-span-2 space-y-6">
          {/* Hero / Summary */}
          <section className="bg-gradient-to-r from-gray-800/60 to-gray-800/40 rounded-2xl p-6 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold">Hi, I’m Rohan 👋</h2>
                <p className="text-gray-300 mt-2 max-w-2xl">
                  I’m a Mechatronics student interested in mechanical systems, control, and building frontend experiences that highlight my
                  projects, internships and problem-solving journey. I combine hands-on workshop experience with software skills like Python and React.
                </p>
              </div>

              <div className="flex gap-3 flex-wrap">
                <a href={assets.certDelphi} target="_blank" rel="noreferrer" className="px-4 py-2 bg-green-600 rounded-lg text-sm">
                  Delphi Cert
                </a>
                <a href={assets.certKhivraj} target="_blank" rel="noreferrer" className="px-4 py-2 bg-yellow-600 rounded-lg text-sm">
                  Khivraj Cert
                </a>
                <a href={contact.leetcode} target="_blank" rel="noreferrer" className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg text-sm">
                  LeetCode
                </a>
                <a href={contact.codolioProfile} target="_blank" rel="noreferrer" className="px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg text-sm">
                  Codolio
                </a>
              </div>
            </div>
          </section>

          {/* Codolio / Stats */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold">Coding Profile — Codolio</h3>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-4xl font-bold">{codolio.totalQuestions}</div>
                  <div className="text-xs text-gray-400">Total Questions</div>
                </div>
                <div>
                  <div className="text-4xl font-bold">{codolio.totalActiveDays}</div>
                  <div className="text-xs text-gray-400">Active Days</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{codolio.contests}</div>
                  <div className="text-xs text-gray-400">Contests</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{codolio.codechefSolved}</div>
                  <div className="text-xs text-gray-400">CodeChef Solved</div>
                </div>
              </div>

              <div className="mt-4">
                <img src={assets.codolio} alt="codolio" className="rounded-md border border-gray-700 w-full object-contain" />
                <a href={codolio.profileLink} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-indigo-300 underline">
                  Open Codolio Profile
                </a>
              </div>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold">Internships</h3>
              <div className="mt-4 space-y-4">
                {internships.map((it) => (
                  <div key={it.company} className="flex gap-4 items-start">
                    <img
                      src={it.image}
                      alt={it.company}
                      className="w-20 h-20 object-cover rounded-md border border-gray-700"
                    />
                    <div>
                      <div className="font-semibold">{it.company}</div>
                      <div className="text-xs text-gray-400">{it.timeframe}</div>
                      <div className="text-sm mt-1">{it.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Projects / Coursework */}
          <section className="bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold">Selected Projects & Coursework</h3>
            <p className="text-sm text-gray-300 mt-2">
              Add your projects here (examples below). Each card can link to GitHub or a live demo.
            </p>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <article className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <h4 className="font-semibold">Workshop Automation — (Course Project)</h4>
                <p className="text-xs text-gray-400 mt-2">
                  CAD design in SolidWorks and control scripts in Python to automate a small test rig.
                </p>
                <div className="mt-3 text-xs flex gap-2">
                  <span className="px-2 py-1 border rounded">SolidWorks</span>
                  <span className="px-2 py-1 border rounded">Python</span>
                </div>
              </article>

              <article className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <h4 className="font-semibold">Problem Solving Series — CodeChef</h4>
                <p className="text-xs text-gray-400 mt-2">
                  Practiced 250+ problems on CodeChef, focusing on arrays, hashing and greedy algorithms.
                </p>
                <div className="mt-3 text-xs flex gap-2">
                  <span className="px-2 py-1 border rounded">Algorithms</span>
                  <span className="px-2 py-1 border rounded">DSA</span>
                </div>
              </article>

              <article className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <h4 className="font-semibold">Frontend Portfolio (This site)</h4>
                <p className="text-xs text-gray-400 mt-2">
                  Built with React + Tailwind. Responsive layout and PDF resume download.
                </p>
                <div className="mt-3 text-xs flex gap-2">
                  <span className="px-2 py-1 border rounded">React</span>
                  <span className="px-2 py-1 border rounded">Tailwind</span>
                </div>
              </article>
            </div>
          </section>

          {/* Footer */}
          <section className="text-center text-sm text-gray-400">
            <p>
              If you'd like this portfolio exported as a full React project (with assets placed and a README),
              you can extend from this layout and deploy it to GitHub Pages, Vercel, or Netlify.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
