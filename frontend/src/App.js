import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MeetUs from "./pages/MeetUs";
import Creations from "./pages/Creations";
import Podcast from "./pages/Podcast";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meet-us" element={<MeetUs />} />
          <Route path="/creations" element={<Creations />} />
          <Route path="/podcast" element={<Podcast />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
