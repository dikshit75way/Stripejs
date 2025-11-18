import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./page/page";
import AddBlog from "./page/Addblog";
import SingleBlog from "./page/SingleBlog";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-blog" element={<AddBlog />} />
        <Route path="/blog/:slug" element={<SingleBlog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
