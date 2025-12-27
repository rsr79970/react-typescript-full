import type { FC } from "react";
import "../../styles/Content.css";
import shoeImg from "../../../public/shoespng.parspng.com_.png"; // 👟 Добавь картинку в public

const Content: FC = () => {
  return (
    <main className="content">
      {/* Левая часть — текст */}
      <div className="content-text">
        <h1>
          Just <span>Do</span> It.
        </h1>
        <p>
          Современная коллекция Nike — это сочетание стиля, комфорта и
          инноваций. Найди свою пару и почувствуй скорость будущего.
        </p>
        <div className="content-buttons">
          <button className="btn-primary">Купить сейчас</button>
          <button className="btn-secondary">Узнать больше</button>
        </div>
      </div>

      {/* Правая часть — изображение */}
      <div className="content-image">
        <img src={shoeImg} alt="Nike Air Shoe" />
      </div>
    </main>
  );
};

export default Content;