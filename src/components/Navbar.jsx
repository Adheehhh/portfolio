import{Link} from 'react-router-dom';
import About from './About';
import Intro from './Intro';
import Project from './Project';
import Education from './Education';
function Navbar() {
    return(
        <div>
        <nav>
        <Link to="/">Intro</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">contcat</Link>
        <Link to="/project">Project</Link>
        <Link to="/education">Education</Link>
        <Link to="/skill">Skill</Link>
        </nav>
        </div>

    )
}
export default Navbar