import logo from '../files/logo.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <img src={logo} alt="RJ — Developer and Catalyst" className="logo footer__logo" />
        <p>© {new Date().getFullYear()} Roque Jerico Turingan</p>
        <a href="#top" className="footer__top">Back to top</a>
      </div>
    </footer>
  );
}
