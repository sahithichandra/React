import "./App.css"
import Register from "./pages/Auth/Register.jsx"
import Login from "./pages/Auth/Login.jsx"
import { useState } from "react"
import Header from "./components/Header/Header.jsx"
import Footer from "./components/Footer/Footer.jsx"

function App() {
const [currentPage, setCurrentPage] = useState('register');
return (
    <div className="app-layout">
      <Header onNavigate = {setCurrentPage} />
     {currentPage === 'register' ? <Register /> : <Login /> }
      <Footer />
    </div>
  );

}
export default App;
