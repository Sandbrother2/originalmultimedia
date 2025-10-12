import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MeetUs from "./pages/MeetUs";
import Creations from "./pages/Creations";
import Podcast from "./pages/Podcast";
import Booking from "./pages/Booking";
import BookingAdmin from "./pages/BookingAdmin";
import Canada2025 from "./pages/Canada2025";
import News from "./pages/News";
import SubmitNow from "./pages/SubmitNow";
import Radio from "./pages/Radio";
import DigitalMarketing from "./pages/DigitalMarketing";
import Magazine from "./pages/Magazine";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meet-us" element={<MeetUs />} />
          <Route path="/creations" element={<Creations />} />
          <Route path="/podcast" element={<Podcast />} />
          <Route path="/news" element={<News />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/submit-now" element={<SubmitNow />} />
          <Route path="/radio" element={<Radio />} />
          <Route path="/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/magazine" element={<Magazine />} />
          <Route path="/booking-admin" element={<BookingAdmin />} />
          <Route path="/canada-2025" element={<Canada2025 />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
