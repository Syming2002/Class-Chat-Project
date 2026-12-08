import { NavLink } from "react-router";

import "../styles/nav.css";
import type { IconBaseProps } from "react-icons";

interface LinkProps {
  title: string;
  iconType: IconBaseProps;
}

function Link({ title, iconType }: LinkProps) {
  return (
    <div className="navlink-div">
      <>
        {iconType}
        <NavLink className="navlink" to={title.toLowerCase()}>
          {title}
        </NavLink>
      </>
    </div>
  );
}

export default Link;
