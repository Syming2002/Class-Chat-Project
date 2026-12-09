import Link from "./Link";

import "../styles/nav.css";
import {
  MdContentPasteSearch,
  MdOutlineDomainVerification,
} from "react-icons/md";
import { FaHandsHelping, FaNodeJs } from "react-icons/fa";
import { IoIosLogIn, IoLogoJavascript } from "react-icons/io";
import { CiSquarePlus } from "react-icons/ci";

function Navbar() {
  return (
    <aside className="navbar">
      <h1>Rooms</h1>
      <Link title="Main" iconType={<MdOutlineDomainVerification />} />
      <Link title="Help" iconType={<FaHandsHelping />} />
      <Link title="JavaScript" iconType={<IoLogoJavascript />} />
      <Link title="Node.js" iconType={<FaNodeJs />} />
      <Link title="GIP Search" iconType={<MdContentPasteSearch />} />
      <div className="register-login-wrapper">
        <Link title="Register" iconType={<CiSquarePlus />} />
        <Link title="Login" iconType={<IoIosLogIn />} />
      </div>
    </aside>
  );
}

export default Navbar;
