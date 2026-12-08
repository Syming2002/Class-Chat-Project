import Navbar from "../components/Navbar";

import "../styles/pages.css";

function RoomsPage() {
  return (
    <div className="rooms-page-div">
      <Navbar />
      <div className="rooms-page-wrapper">
        <h1 className="welcome-h1">Welcome to our messaging</h1>
      </div>
    </div>
  );
}

export default RoomsPage;
