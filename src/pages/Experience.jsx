import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import useScrollReveal from "../hooks/useScrollReveal";

const tabs = [
  { id: "seo", label: "SEO" },
  { id: "marketing", label: "Digital Marketing" },
  { id: "mern", label: "MERN Development" },
];

const content = {
  seo: {
    items: [
      { role: "On-Page SEO — Rapid IT Zone", duration: "Current", current: true, description: "Executing a full on-page SEO content strategy for rapiditzone.com, including keyword research, meta titles/descriptions, heading structures, content optimization, and internal linking. Using Semrush for data-backed SEO decisions targeting clients in Pakistan, UAE, USA, and Canada." },
      { role: "SEO Strategy & Research", duration: "3 Months", current: false, description: "Implemented on-page and off-page SEO strategies to improve website visibility and search rankings using Semrush, Ahrefs, Moz, Ubersuggest, Google Analytics, Search Console, and Tag Manager. Conducted in-depth keyword research aligned with search intent." },
    ],
    tags: ["Technical SEO", "Keyword Research", "Semrush", "Ahrefs", "Moz", "Google Analytics", "Search Console"],
  },
  marketing: {
    items: [
      { role: "Digital Marketing Campaigns", duration: "3 Months", current: false, description: "Managed social media campaigns and ran Meta Ads to boost online visibility, engagement, and audience reach, working alongside SEO efforts for a consistent growth strategy." },
    ],
    tags: ["Social Media Marketing", "Meta Ads", "Content Strategy", "Audience Growth"],
  },
  mern: {
    items: [
      { role: "MERN Stack Developer", duration: "6 Months", current: false, description: "Developed and maintained responsive web applications using MongoDB, Express.js, React.js, and Node.js, working across both frontend and backend to deliver efficient, scalable solutions." },
    ],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
    projectLink: true,
  },
};

export default function Experience() {
  useScrollReveal();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState(tabs.some((t) => t.id === initialTab) ? initialTab : "seo");

  useEffect(() => {
    if (tabs.some((t) => t.id === initialTab)) setActiveTab(initialTab);
  }, [initialTab]);

  const active = content[activeTab];

  return (
    <section id="experience">
      <div className="container">
        <div className="exp-head reveal">
          <div className="eyebrow">experience</div>
          <h2>Where I've worked</h2>
        </div>

        <div className="exp-layout">
          {/* vertical tab rail */}
          <div className="exp-rail reveal">
            {tabs.map((t, i) => (
              <button key={t.id} className={`exp-tab ${activeTab === t.id ? "active" : ""}`} onClick={() => setActiveTab(t.id)}>
                <span>0{i + 1}</span>{t.label}
              </button>
            ))}
          </div>

          {/* role rows */}
          <div className="exp-panel" key={activeTab}>
            {active.items.map((item, i) => (
              <article className={`exp-row ${item.current ? "current" : ""}`} key={i}>
                <div className="exp-when">{item.duration}</div>
                <div className="exp-what">
                  <h3>{item.role}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
            <div className="exp-tags">{active.tags.map((t) => <span key={t}>{t}</span>)}</div>
            {active.projectLink && (
              <Link to="/projects" className="exp-link">see the Fitness Tracker project built during this role →</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
