import { NavLink } from "react-router-dom";

export function ExtendedLink({ to, children }) {
  return (
    <>
      <NavLink to={to}>{children}</NavLink>
    </>
  );
}
