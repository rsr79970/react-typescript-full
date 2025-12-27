import type { FC } from "react";
import '../../styles/Header.css'
import logo from "../../../public/Nike-Logo-1978.png";

interface HeaderProps {
  onButtonClick?: () => void; // необязательная функция для кнопки
}

const Header: FC<HeaderProps> = ({ onButtonClick }) => {
  return (
    <nav>
      <div className="logo">
        <img src={logo} alt="Nike logo" />
      </div>
      <ul>
        <li>Home</li>
        <li>About us</li>
        <li>Products</li>
        <li>Contact</li>
      </ul>
      <button onClick={onButtonClick}>Click me</button>
    </nav>
  );
};

export default Header;