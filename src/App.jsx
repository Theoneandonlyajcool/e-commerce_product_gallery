import "./App.css";
import Header from "./Components/Header/Header";
import Hero from "./Components/Hero/Hero";
import Products from "./Components/products/Products";

const App = () => {
  return (
    <div>
      <div>
        <Header />
      </div>

      <div>{/* <Hero /> */}</div>

      <div>
        <Products />
      </div>
    </div>
  );
};

export default App;
