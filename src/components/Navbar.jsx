import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../features/authSlice";

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <Link to="/">MyNet</Link>{" "}
      {user ? (
        <>
          <Link to="/profile">{user.username}</Link> <button onClick={() => dispatch(logout())}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link> <Link to="/register">Register</Link>
        </>
      )}
    </div>
  );
}
