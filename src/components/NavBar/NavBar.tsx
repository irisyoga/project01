import { NavLink } from "react-router-dom";
import s from "./NavBar.module.css";

export default function NavBar() {
  return (
    <nav className={s.container}>
      <NavLink to={"/"}>Home</NavLink>;<NavLink to={"/about"}>About</NavLink>;
      <NavLink to={"/contact"}>Contact</NavLink>;
      <NavLink to={"/account"}>Personal account</NavLink>;
      <NavLink to={"/gender-reveal"}>Gender Reveal</NavLink>;
      <NavLink to={"/nationalize"}>Nationalize</NavLink>;
      <NavLink to={"/counter"}>Counter</NavLink>;
      <NavLink to={"/space-mission"}>Space Mission</NavLink>;
      <NavLink to={"/ideal-weight"}>Ideal Weight</NavLink>
    </nav>
  );
}
