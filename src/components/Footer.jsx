export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="footer">
      <div className="container footer-top">
        <span className="footer-word" aria-hidden="true">usama habib</span>
        <div className="footer-info">
          <p>Designed &amp; built by Usama Habib, SEO Specialist &amp; MERN Stack Developer.</p>
          <div className="footer-links">
            <a href="mailto:usamahabib8777@gmail.com">Email</a>
            <a href="tel:03134338644">Call</a>
          </div>
        </div>
      </div>
      <div className="status-bar">
        <span className="status-item"><span className="status-dot" />online · SEO + MERN portfolio</span>
        <span>© {year} Usama Habib</span>
      </div>
    </footer>
  );
}
