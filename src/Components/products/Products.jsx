import "./Products.css";
import Card from "../Card/Card";
import { useEffect, useState } from "react";

const Products = () => {
  const [Api_data, SetApi_data] = useState([]);

  useEffect(() => {
    async function Fetch_products() {
      const res = await fetch("https://fakestoreapi.com/products", {
        method: "GET",
      });
      const data = await res.json();
      SetApi_data(data);
    }

    Fetch_products();
  }, []);

  const mapped = Api_data.map((ele, idx) => {
    return <Card key={idx} Card_data={ele} />;
  });

  return (
    <div className="Products_cont">
      <div
        className="Products_child"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          //   justifyContent: "center",
        }}
      >
        <div style={{ marginBottom: "1rem" }}>
          <h1>Trending Products</h1>
        </div>

        {/* Products Card */}

        <div className="Card_products_cont">{mapped}</div>
      </div>
    </div>
  );
};

export default Products;
