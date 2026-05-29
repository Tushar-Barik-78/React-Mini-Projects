import { useEffect, useRef, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const handelMenuBar = () => {
    setShowMenu(!showMenu);
  };

  // outside click handle
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  return (
    <section className="section-navbar">
      <div className="container ">
        <div className="brand">
          <h1>
            Rahul<span>Tech</span>
          </h1>
        </div>
        <div ref={menuRef} className={showMenu ? "mobile-view" : "web-view"}>
          <ul className="navbar">
            <li>
              <a href="#" onClick={()=>setShowMenu(!showMenu)}>Home</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Services</a>
            </li>
            <li>
              <a href="https://www.instagram.com/tushar_barik_06/">Contact</a>
            </li>
          </ul>
        </div>

        <div className="ham-menu" ref={buttonRef}>
          <button onClick={handelMenuBar}>
            <GiHamburgerMenu />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Navbar;
