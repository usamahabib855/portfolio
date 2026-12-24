// import { useState } from "react";
// import { NavLink } from "react-router-dom";

// const links = [
//   { to: "/", label: "home" },
//   { to: "/education", label: "education" },
//   { to: "/experience", label: "experience" },
//   { to: "/projects", label: "projects" },
//   { to: "/contact", label: "contact" },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="navbar" id="navbar">
//       <div className="container navbar-inner">
//         <NavLink to="/" className="logo" onClick={() => setOpen(false)}>
//           usama<span>habib</span>.dev
//         </NavLink>
//         <nav className={`nav-links ${open ? "open" : ""}`}>
//           {links.map((link) => (
//             <NavLink
//               key={link.to}
//               to={link.to}
//               end={link.to === "/"}
//               className={({ isActive }) => (isActive ? "active" : "")}
//               onClick={() => setOpen(false)}
//             >
//               {link.label}
//             </NavLink>
//           ))}
//         </nav>
//         <button
//           className="nav-toggle"
//           aria-label="Toggle navigation menu"
//           onClick={() => setOpen((o) => !o)}
//         >
//           {open ? "✕" : "☰"}
//         </button>
//       </div>
//     </header>
//   );
// }

import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "home" },
  { to: "/education", label: "education" },
  { to: "/experience", label: "experience" },
  { to: "/projects", label: "projects" },
  { to: "/contact", label: "contact" },
];

export default function Navbar() {
  return (
    <header className="navbar" id="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="logo">
          usama<span>habib</span>.dev
        </NavLink>
        <nav className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}