import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomeSection from "./HomeSection";
import ReservationForm from "./ReservationForm";
import ReservationList from "./ReservationList";
import PaymentPage from "./PaymentPage";
import PaymentSuccess from "./PaymentSuccess";
import { FaCreditCard } from "react-icons/fa";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <div className="app-root">
                <div className="app-bg-overlay" />

                <div className="app-container">

                    {/* HEADER */}
                    <header className="app-header">
                        <div className="app-logo">
                            <img src="src/assets/gotel.png" alt="Gotel Logo" className="gotel-logo"/>
                            <div>
                                <h1>GÔTEL</h1>
                                <p>Hotel Reservation Service</p>
                            </div>
                        </div>

                        <nav className="lux-navbar">

                            {/* LIENS À GAUCHE */}
                            <div className="lux-nav-left">
                                <Link to="/" className="lux-link">Accueil</Link>
                                <Link to="/reservation" className="lux-link">Nouvelle réservation</Link>
                                <Link to="/reservations" className="lux-link">Mes réservations</Link>
                            </div>

                            {/* ICÔNE PAIEMENT À DROITE */}
                            <div className="lux-nav-right">
                                <Link to="/payment" className="lux-pay-link" title="Paiement">
                                    <FaCreditCard/>
                                </Link>
                            </div>

                        </nav>


                    </header>


                    {/* ROUTES */}
                    <main className="app-main">
                        <Routes>
                            <Route path="/" element={<HomeSection/>}/>
                            <Route path="/reservation" element={<ReservationForm/>}/>
                            <Route path="/reservations" element={<ReservationList/>}/>
                            <Route path="/payment" element={<PaymentPage/>}/>
                            <Route path="/payment-success" element={<PaymentSuccess/>}/>
                        </Routes>
                    </main>

                    {/* FOOTER */}
                    <footer className="app-footer">
                        <span>© {new Date().getFullYear()} – Système de Réservation Hôtel</span>
                    </footer>
                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
