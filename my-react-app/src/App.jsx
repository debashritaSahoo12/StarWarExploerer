import {BrowserRouter as Router,Routes,Route, Navigate} from "react-router-dom";
import Navbar from "./components/Navbar";
import Films from "./pages/Films";
import People from "./pages/People";
import Planets from "./pages/Planets";
import Species from "./pages/Species";
import Vehicles from "./pages/Vehicles";
import Starships from "./pages/Starships";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/films" />} />
        <Route path="/" element={<Films />} />
        <Route path="/films" element={<Films />} />
        <Route path="/people" element={<People />} />
        <Route path="/planets" element={<Planets />} />
        <Route path="/species" element={<Species />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/starships" element={<Starships />} />
      </Routes>
    </Router>
  );
}
export default App;