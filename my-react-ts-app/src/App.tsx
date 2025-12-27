import { BrowserRouter, NavLink, Route, Routes} from "react-router-dom";
import UserPage from "./components/UserPage";
import TodosPage from "./components/TodosPage";
import UserItemPage from "./components/UserItemPage";
import TodosItemPage from "./components/TodosItemPage";
import { useState } from "react";
import Card from "./components/Card";
const App = () => {
  // const users: IUser[] = [
  //   {id: 1, name: 'Umid', email: 'umid@gmail.com', address: {city: 'Uzbekistan', street:'tashkent', suite: 'Oqtepa', zipcode: 'helloo' }},
  //   {id: 1, name: 'Saidamir', email: 'rsr@gmail.com', address: {city: 'Uzbekistan', street:'tashkent', suite: 'TTZ', zipcode: 'helloo' }},
  //   {id: 1, name: 'Muhammadamin', email: 'muhammadamin@gmail.com', address: {city: 'Uzbekistan', street:'tashkent', suite: 'Metro', zipcode: 'helloo' }}
  // ]
  const [isDark, setIsDark] = useState<boolean>(false)
  return (
    <div className={isDark ? "dark" : "light"}>
      <button onClick={() => {setIsDark(!isDark)}}>toggle mode</button>
      
      <Card
        onClick={(num) => console.log("clicked", num)}
        variant={"primary"}
        width="200px"
        height="200px"
      >
        <button>Click</button>
      </Card>
      
        <BrowserRouter>
          <div style={{display: 'flex', gap: '20px'}}>
            <NavLink to='/users'>User</NavLink>
            <NavLink to='/todos'>Todos</NavLink>
          </div>
        <Routes>
          <Route path="/users" element={<UserPage />} />
          <Route path="/todos" element={<TodosPage />} />
          <Route path="/users/:id" element={<UserItemPage />} />
          <Route path="/todos/:id" element={<TodosItemPage />} />
        </Routes>
    </BrowserRouter>
    </div>
  );
};

export default App;