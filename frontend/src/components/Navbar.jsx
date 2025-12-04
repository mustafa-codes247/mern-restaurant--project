import React from "react";
import { useState } from "react";
import { data } from "../restApi.json";
import { GitHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const [show, SetShow] = useState(false);

  return (
    <>
      <nav>
        <div className="">Logo</div>
        <div className={show ? "navlinks showmenu" : "navLinks"}>
          <div className="links">
            {data[0].navbarLinks.map((element) => {
              return (
                <Link
                  to={element.link}
                  key={element.id}
                  spy={true}
                  smooth={true}
                  duration={500}
                >
                  {element.title}
                </Link>
              );
            })}
          </div>
          <button className="menuBtn">Our Menu</button>
        </div>
        <div className="hamBurger" onClick={()=>SetShow(!Show)}>
            <GitHamburgerMenu/>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
