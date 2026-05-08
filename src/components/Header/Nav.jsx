import react from "react";
import { Link } from "react-router-dom";
const Nav = () => {
    return(
        <nav className="navbar">
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/categories">Categories</Link></li>
                <li><Link to="/deals">Deals</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>

        </nav>
    );
}
export default Nav;