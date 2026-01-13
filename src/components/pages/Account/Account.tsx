import { NavLink, Outlet } from "react-router-dom";


export default function Account() {
  return (
    <div>
      <h2>Personal account</h2>

      <nav>
        <NavLink to="info">UserInfo</NavLink>;
        <NavLink to="settings">Settings</NavLink>;
      </nav>
      <Outlet />
    </div>
  );
}
