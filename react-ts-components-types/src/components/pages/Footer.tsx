import type { FC, ReactNode } from "react";
import '../../styles/Footer.css'
interface FooterProps {
  children?: ReactNode; // если нужно вставить произвольный контент
  year?: number; // например, © 2025
}

const Footer: FC<FooterProps> = ({ children, year = 2025 }) => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Логотип и описание */}
        <div className="footer-section">
          <h2 className="footer-logo">NIKE</h2>
          <p>© {year} Nike. Все права защищены.</p>
        </div>

        {/* Навигация */}
        <div className="footer-section">
          <h3>Навигация</h3>
          <ul>
            <li>Главная</li>
            <li>О нас</li>
            <li>Продукты</li>
            <li>Контакты</li>
          </ul>
        </div>

        {/* Соцсети */}
        <div className="footer-section">
          <h3>Мы в соцсетях</h3>
          <div className="socials">
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </div>

      {children && <div className="footer-extra">{children}</div>}
    </footer>
  );
};

export default Footer;