import './../styles/footer.css';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div>
            <p className="footer-name">Endegena</p>
            <p className="footer-tag">Web Developer · Database Administrator</p>
          </div>
        </div>
        <p className="footer-meta">
            &copy; {year} — All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
