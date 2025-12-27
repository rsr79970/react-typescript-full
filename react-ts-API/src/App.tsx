import AddProduct from "./pages/AddProducts";
import UsersFetch from "./pages/Fecht";
import Users from "./pages/Fecht";
import Products from "./pages/Products"

const App = () => {
  return (
    <div>
      <Products />
      <AddProduct />
      
      <Users />
      <UsersFetch />
    </div>
  )
}

export default App;