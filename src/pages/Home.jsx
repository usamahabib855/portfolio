// import { Link } from "react-router-dom";
// import useTilt from "../hooks/useTilt";
// import useScrollReveal from "../hooks/useScrollReveal";
// import profilePhoto from "../images/profile1.jpeg";

// const marqueeTools = ["SEO", "Semrush", "Ahrefs", "Moz", "Google Analytics", "Search Console", "React.js", "Node.js", "Express.js", "MongoDB", "Meta Ads"];

// const focusAreas = [
//   { num: "01", title: "SEO", blurb: "Technical, on-page and off-page SEO: keyword research, content optimization, and data-backed decisions with Semrush.", tab: "seo" },
//   { num: "02", title: "Digital Marketing", blurb: "Social media campaigns and Meta Ads that grow visibility, engagement, and audience reach.", tab: "marketing" },
//   { num: "03", title: "MERN Development", blurb: "Full stack web apps built with MongoDB, Express, React, and Node.js, from idea to shipped product.", tab: "mern" },
// ];

// export default function Home() {
//   useScrollReveal();
//   const { ref, handleMouseMove, handleMouseLeave } = useTilt(6);

//   return (
//     <>
//       {/* ===== HERO: split, giant type + polaroid photo ===== */}
//       <section id="hero">
//         <span className="hero-bg-name" aria-hidden="true">USAMA</span>
//         <div className="container hero-wrap">
//           <div className="hero-copy">
//             <div className="hero-tag"><span className="dot" />available for freelance &amp; full-time roles</div>
//             <h1>
//               SEO <em>&amp;</em><br />MERN<br />
//               <span className="gradient-text">Developer.</span>
//             </h1>
//             <p className="hero-lead">
//               I'm Usama Habib. I help businesses grow through data-driven SEO and marketing, and I build the web apps that growth runs on.
//             </p>
//             <div className="hero-actions">
//               <Link to="/experience" className="btn btn-primary">see my experience →</Link>
//               <Link to="/projects" className="btn btn-ghost">view projects</Link>
//             </div>
//             <ul className="hero-meta">
//               <li><strong>9+</strong><span>months experience</span></li>
//               <li><strong>SEO + MERN</strong><span>marketing meets code</span></li>
//               <li><strong>Lahore</strong><span>remote &amp; on-site</span></li>
//             </ul>
//           </div>

//           <div className="hero-photo" ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
//             <span className="shape shape-1" />
//             <span className="shape shape-2" />
//             <figure className="hero-frame">
//               <span className="frame-tape">SEO · MERN</span>
//               <img src={profilePhoto} alt="Usama Habib" />
//               <figcaption>"Data-driven strategy, shipped in code."</figcaption>
//             </figure>
//             <span className="hero-chip chip-1">Semrush</span>
//             <span className="hero-chip chip-2">React.js</span>
//             <span className="hero-chip chip-3">Meta Ads</span>
//           </div>
//         </div>
//       </section>

//       {/* ===== SKILLS TICKER ===== */}
//       <div id="skills-marquee">
//         <div className="marquee-track">
//           {[...marqueeTools, ...marqueeTools].map((t, i) => (
//             <span className={`tool t${(i % marqueeTools.length) % 8}`} key={`${t}-${i}`}>{t}</span>
//           ))}
//         </div>
//       </div>

//       {/* ===== FOCUS: big list rows ===== */}
//       <section id="focus">
//         <div className="container">
//           <div className="focus-head reveal">
//             <div className="eyebrow">what i do</div>
//             <h2>Three things<br />I focus on</h2>
//           </div>
//           <div className="focus-list">
//             {focusAreas.map((a) => (
//               <Link to={`/experience?tab=${a.tab}`} className="focus-row reveal" key={a.title}>
//                 <span className="focus-num">{a.num}</span>
//                 <h3>{a.title}</h3>
//                 <p>{a.blurb}</p>
//                 <span className="focus-arrow">↗</span>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ===== CTA: full-width gradient band ===== */}
//       <section id="home-cta">
//         <div className="container cta-inner reveal">
//           <h2>Have a project<br />or a role in mind?</h2>
//           <div className="cta-side">
//             <p>Whether it's an SEO strategy, a marketing campaign, or a full stack build, let's talk.</p>
//             <Link to="/contact" className="btn cta-btn">get in touch →</Link>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

import { Link } from "react-router-dom";
import useTilt from "../hooks/useTilt";
import useScrollReveal from "../hooks/useScrollReveal";
import profilePhoto from "../images/profile1.jpeg";

const marqueeTools = ["SEO", "Semrush", "Ahrefs", "Moz", "Google Analytics", "Search Console", "React.js", "Node.js", "Express.js", "MongoDB", "Meta Ads"];

const focusAreas = [
  { num: "01", title: "SEO", blurb: "Technical, on-page and off-page SEO: keyword research, content optimization, and data-backed decisions with Semrush.", tab: "seo" },
  { num: "02", title: "Digital Marketing", blurb: "Social media campaigns and Meta Ads that grow visibility, engagement, and audience reach.", tab: "marketing" },
  { num: "03", title: "MERN Development", blurb: "Full stack web apps built with MongoDB, Express, React, and Node.js, from idea to shipped product.", tab: "mern" },
];

export default function Home() {
  useScrollReveal();
  const { ref, handleMouseMove, handleMouseLeave } = useTilt(6);

  return (
    <>
      {/* ===== HERO: split, giant type + portrait ===== */}
      <section id="hero">
        <span className="hero-bg-name" aria-hidden="true">USAMA</span>
        <div className="container hero-wrap">
          <div className="hero-copy">
            <div className="hero-tag"><span className="dot" />available for freelance &amp; full-time roles</div>
            <h1>
              SEO <em>&amp;</em><br />MERN<br />
              <span className="gradient-text">Developer.</span>
            </h1>
            <p className="hero-lead">
              I'm Usama Habib. I help businesses grow through data-driven SEO and marketing, and I build the web apps that growth runs on.
            </p>
            <div className="hero-actions">
              <Link to="/experience" className="btn btn-primary">see my experience →</Link>
              <Link to="/projects" className="btn btn-ghost">view projects</Link>
            </div>
            <ul className="hero-meta">
              <li><strong>9+</strong><span>months experience</span></li>
              <li><strong>SEO + MERN</strong><span>marketing meets code</span></li>
              <li><strong>Lahore</strong><span>remote &amp; on-site</span></li>
            </ul>
          </div>

          <div className="hero-photo" ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
            <div className="photo-card">
              <img src={profilePhoto} alt="Usama Habib" />
              <div className="photo-info">
                <div>
                  <strong>Usama Habib</strong>
                  <span>SEO &amp; MERN Developer</span>
                </div>
                <span className="photo-status"><i />open to work</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SKILLS TICKER ===== */}
      <div id="skills-marquee">
        <div className="marquee-track">
          {[...marqueeTools, ...marqueeTools].map((t, i) => (
            <span className={`tool t${(i % marqueeTools.length) % 8}`} key={`${t}-${i}`}>{t}</span>
          ))}
        </div>
      </div>

      {/* ===== FOCUS: big list rows ===== */}
      <section id="focus">
        <div className="container">
          <div className="focus-head reveal">
            <div className="eyebrow">what i do</div>
            <h2>Three things<br />I focus on</h2>
          </div>
          <div className="focus-list">
            {focusAreas.map((a) => (
              <Link to={`/experience?tab=${a.tab}`} className="focus-row reveal" key={a.title}>
                <span className="focus-num">{a.num}</span>
                <h3>{a.title}</h3>
                <p>{a.blurb}</p>
                <span className="focus-arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA: full-width gradient band ===== */}
      <section id="home-cta">
        <div className="container cta-inner reveal">
          <h2>Have a project<br />or a role in mind?</h2>
          <div className="cta-side">
            <p>Whether it's an SEO strategy, a marketing campaign, or a full stack build, let's talk.</p>
            <Link to="/contact" className="btn cta-btn">get in touch →</Link>
          </div>
        </div>
      </section>
    </>
  );
}