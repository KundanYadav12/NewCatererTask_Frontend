import { BrowserRouter, Routes, Route } from "react-router-dom";
import Caterers from "./pages/Caterers";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Caterers />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;