import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Menu from "./pages/Menu";

function Layout() {
  const location = useLocation();
  const isMenu = location.pathname.startsWith("/menu/")|| location.pathname === "/categories";

  return (
    <>
    { !isMenu && <Header />}
    <Routes>
      <Route index path="/" element={<Home />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/menu/:slug" element={<Menu />}/>
    </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
