import { FaCalendarCheck, FaCreditCard, FaBed } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function HomeSection() {

    const navigate = useNavigate();

    return (
        <section className="home-section">
            <div className="home-left">
                <h2>Bienvenue dans votre back-office hôtel 5⭐</h2>
                <p>
                    Gérez vos réservations en toute simplicité : sélection de chambre,
                    dates, paiement et confirmation – le tout dans une interface claire
                    et élégante.
                </p>

                <div className="home-steps">
                    <div className="home-step">
                        <FaCalendarCheck className="home-step-icon" />
                        <div>
                            <h3>1. Choisir la période</h3>
                            <p>Sélectionnez les dates de séjour.</p>
                        </div>
                    </div>

                    <div className="home-step">
                        <FaBed className="home-step-icon" />
                        <div>
                            <h3>2. Sélectionner la chambre</h3>
                            <p>Associez une chambre à la réservation.</p>
                        </div>
                    </div>

                    <div className="home-step">
                        <FaCreditCard className="home-step-icon" />
                        <div>
                            <h3>3. Confirmation & paiement</h3>
                            <p>Paiement sécurisé et automatisé.</p>
                        </div>
                    </div>
                </div>

                {/* 🔥 REDIRECTION */}
                <button
                    className="primary-btn"
                    onClick={() => navigate("/reservation")}
                >
                    <FaCalendarCheck /> Créer une nouvelle réservation
                </button>
            </div>

            <div className="home-right">
                <div className="home-image-card">
                    <div className="home-image-overlay">
                        <span className="badge">Hôtel Sofitel</span>
                        <h3>Une expérience de luxe pour vos clients</h3>
                        <p>Casablanca • Chambres spacieuses • Vue panoramique</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
