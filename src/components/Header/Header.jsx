import react from "react";
import Searchbar from "./Searchbar";
import Icons from "./Icons";
import Nav from "./Nav";
import Logo from "./Logo";
import "../../css/Header.css"

const Header = () => {
  return (
    <header className="Header"> 
    <div className="header top">
      <Logo/>
      <Searchbar/>
      <Icons/>
    </div>
    <Nav/>
    </header>
  );
}
export default Header;