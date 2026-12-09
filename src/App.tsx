import { HashRouter, Route, Routes } from "react-router";

import RoomsPage from "./pages/RoomsPage";
import MainRoomsPage from "./pages/MainRoomPage";

function App() {
  return (
    <>
      <HashRouter>
        <Routes>
          <Route path="/" element={<RoomsPage />} />
          <Route path="/main" element={<MainRoomsPage />} />
        </Routes>
      </HashRouter>
    </>
  );
}

export default App;
