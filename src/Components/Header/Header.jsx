import { useState } from "react";
import "./Header.css";
import { MdMenu } from "react-icons/md";

const Header = () => {
  const [mobileMenuContent, SetMobileMenuContent] = useState(false);

  return (
    <div className="Header_cont">
      <div className="Header_child">
        {/* links and logo */}
        <div className="ll_holder">
          {/* logo */}
          <div>
            <h1>Logo</h1>
          </div>

          {/* links */}
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Shop</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* buttons */}
        <div className="Header_btns_holder">
          <button className="Header_login_btn">Login</button>
          <button className="Header_signup_btn">Sign up</button>
        </div>

        {/* Mobile menu */}
        <div className="mobile_menu_holder">
          <MdMenu
            className="mobile_menu"
            onClick={() => SetMobileMenuContent(!mobileMenuContent)}
          />

          {/* Mobile menu content */}
          {/* 
          {mobileMenuContent && (
            <div className="mobile_menu_content_holder">
              <div className="mobile_menu_content">
                <ul>
                  <li>Home</li>
                  <li>About </li>
                  <li>Shop</li>
                  <li>Contact</li>
                </ul>

                
                <div className="Your_cart_holder">
                  <h1>Your cart</h1>
                  <div className="Cart_items_holder"></div>
                  <button className="Checke_out_btn">Check out</button>
                </div>
              </div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default Header;
