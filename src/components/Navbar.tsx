import Link from "./Link";

import "../styles/nav.css";
import {
  MdContentPasteSearch,
  MdOutlineDomainVerification,
} from "react-icons/md";
import { FaHandsHelping, FaNodeJs } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";

function Navbar() {
  return (
    <aside className="navbar">
      <h1>Rooms</h1>
      <Link title="Main" iconType={<MdOutlineDomainVerification />} />
      <Link title="Help" iconType={<FaHandsHelping />} />
      <Link title="JavaScript" iconType={<IoLogoJavascript />} />
      <Link title="Node.js" iconType={<FaNodeJs />} />
      <Link
        title="Global Internship Search"
        iconType={<MdContentPasteSearch />}
      />
    </aside>
  );
}

export default Navbar;
