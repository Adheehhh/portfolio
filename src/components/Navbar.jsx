
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <div>
            <nav>
                <Link to="/">Intro</Link>
                <Link to="/about">About</Link>
                <Link to="/education">Education</Link>
                <Link to="/skills">Skills</Link>
                <Link to="/project">Project</Link>
                <Link to="/contact">Contact</Link>
            </nav>
        </div>
    );
}

export default Navbar;
