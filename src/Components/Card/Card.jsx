import "./Card.css";

const Card = ({ Card_data }) => {
  return (
    <div className="Card_cont">
      <div className="Card_child">
        {/* image */}
        <div
          className="Card_image_cont"
          style={{ backgroundImage: `url("${Card_data.image}")` }}
        ></div>

        {/* content */}
        <div className="Card_content">
          <h5 style={{ fontSize: ".9rem" }}>{Card_data.title}</h5>
          <p style={{ color: "rgb(70, 70, 70)" }}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum,
            illo.
          </p>

          {/* Buy and price */}
          <div className="Card_price">
            <p style={{ fontWeight: "bold", fontSize: "1.3rem" }}>
              ${Card_data.price}
            </p>

            <button className="Card_buy_btn">Buy</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
