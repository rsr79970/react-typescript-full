import { forwardRef } from "react";

// 1️⃣ Типизация пропсов
interface InputProps {
  placeholder?: string; // placeholder — необязательный пропс
}

// 2️⃣ Компонент с forwardRef
const ForwardRef = forwardRef<HTMLInputElement, InputProps>(
  ({ placeholder }, ref) => {
    // ref указывает на сам <input />
    return <input ref={ref} placeholder={placeholder} />;
  }
);

// 3️⃣ Экспорт компонента
export default ForwardRef;