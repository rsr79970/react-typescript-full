import Card from "./components/Card";
import "./index.css";
import { api } from "./api/api";

const App = () => {
  return (
    <div className="cards">
      {api.map((el) => (
        <div key={el.id}>
          <Card
            onClick={(num) => console.log("clicked", num)}
            variant="outlined"
            width="250px"
            height="250px"
            className="Card primary"
          >
            <div className="card">
              <h1>{el.id}</h1>
              <h1>{el.surname}</h1>
              <h2>{el.name}</h2>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
};

export default App;