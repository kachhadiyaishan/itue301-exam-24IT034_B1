import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
export default function NavBar() {
  const { user, logout } = useAuth();
  return <header className="nav"><Link className="brand" to="/">SwiftParcel<span>.</span></Link>
    {user && <nav><Link to="/book">Book Parcel</Link><Link to="/parcels">My Parcels</Link>{user.role === "agent" && <Link to="/agent">Agent Panel</Link>}<button className="small secondary" onClick={logout}>Logout</button></nav>}
  </header>;
}