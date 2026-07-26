import { NavLink } from "react-router";

const MyNavLink = ({ to, children }) => {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `${isActive ? "text-secondary" : "hover:text-gray-800"} font-medium text-primary`
        }
      >
        {children}
      </NavLink>
    </li>
  );
};

export default MyNavLink;
