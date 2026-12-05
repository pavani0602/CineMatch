import './Header.css';
// import {Link} from 'react-router-dom';
import { NavLink } from 'react-router-dom';
function Header(props) {
  // Destructure props for cleaner code
  const { title, links } = props;

  return (
    <header>
      <div className="left">
        <NavLink to="/">
          <h1>{title}</h1>
        </NavLink>
      </div>
      
      <div className="middle">
        {links.map((link) => (
          <NavLink
            key={link}
            to={
              link === 'Home' ? '/' :
              link === 'Movies' ? '/discover' :
              link === 'TV Shows' ? '/discover?type=tv' :
              link === 'Anime' ? '/discover?type=anime' :
              link === 'Dramas' ? '/discover?type=drama' :
              `/${link.toLowerCase()}`
            }
          >
            {link}
          </NavLink>
        ))}
      </div>

      <div className="right">
        <NavLink to="/my-space" className="profile-icon-link">
          <span>👤</span>
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
