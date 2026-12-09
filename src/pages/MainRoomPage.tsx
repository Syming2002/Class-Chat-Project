import MessagingContent from "../components/MessagingContent";
import Navbar from "../components/Navbar";

import "../styles/pages.css";

function MainRoomsPage() {
  return (
    <div className="page-div">
      <Navbar />
      <div className="page-wrapper">
        <h1 className="welcome-h1">Main</h1>
        <MessagingContent />
      </div>
    </div>
  );
}

export default MainRoomsPage;
