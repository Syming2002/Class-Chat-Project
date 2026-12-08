import { HashRouter, Route, Routes } from "react-router";

import RoomsPage from "./pages/RoomsPage";

function App() {
  return (
    <>
      <HashRouter>
        <Routes>
          <Route path="/" element={<RoomsPage />} />
        </Routes>
      </HashRouter>
    </>
  );
}

export default App;
