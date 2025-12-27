import { useRef } from "react";
import ForwardRef from "./components/ForwardRefExoticComponent";
import Layout from "./components/Layout";
import Card from "./components/ReactNode";
import Header from "./components/pages/Header";
import Footer from "./components/pages/Footer";
import Content from "./components/pages/Content";
import Products from "./components/pages/Products";

const App = () => {
  const inputRef = useRef<HTMLInputElement>(null)

  const focusInput = () => {
    inputRef.current?.focus(); // фокусируем на input через ref
  };

  return (
    <div>
      <Layout header={<Header />} footer={<Footer />}>
        <div>
          {/* <ForwardRef ref={inputRef} placeholder="Введите текст..." />
          <button onClick={focusInput}>Фокус</button>
          <Card>hello world</Card> */}
          <Content />
          <Products />
        </div>
      </Layout>
    </div>
  );
};

export default App;
