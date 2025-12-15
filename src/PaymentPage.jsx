import { useLocation, useNavigate } from "react-router-dom";
import { FaLock, FaCreditCard, FaUser, FaCalendarAlt, FaKey } from "react-icons/fa";
import "./Payment.css";

export default function PaymentPage() {
    const { state } = useLocation();
    const navigate = useNavigate();

    const reservation = state?.reservation;

    // 🔴 Sécurité : accès direct interdit
    if (!reservation) {
        return (
            <div className="pay-center">
                <div className="gotel-pay-card">
                    <h2 className="gotel-pay-title">Aucun paiement requis</h2>
                    <p className="gotel-pay-sub">Vous n’avez aucune réservation à payer</p>
                </div>
            </div>
        );
    }

    const handlePayment = async () => {
        // 🔥 Simulation paiement (microservice payment)
        await new Promise(resolve => setTimeout(resolve, 800));

        navigate("/payment-success", {
            state: { reservation }
        });
    };

    return (
        <div className="pay-center">
            <div className="gotel-pay-card">

                {/* HEADER */}
                <h2 className="gotel-pay-title">
                    <FaCreditCard /> Paiement sécurisé
                </h2>
                <p className="gotel-pay-sub">
                    Réservation #{reservation.id} — Client {reservation.clientName}
                </p>

                {/* Cardholder */}
                <div className="pay-group">
                    <label><FaUser /> Nom complet</label>
                    <input type="text" placeholder="Ex : Bounouifa Iness" />
                </div>

                {/* Card number */}
                <div className="pay-group">
                    <label><FaCreditCard /> Numéro de carte</label>
                    <input type="text" placeholder="0000 0000 0000 0000" maxLength="19" />
                </div>

                {/* Date + CVV */}
                <div className="pay-row">
                    <div className="pay-group">
                        <label><FaCalendarAlt /> Expiration</label>
                        <input type="text" placeholder="MM/AA" maxLength="5" />
                    </div>

                    <div className="pay-group">
                        <label><FaKey /> CVV</label>
                        <input type="password" placeholder="***" maxLength="3" />
                    </div>
                </div>

                {/* Button */}
                <button className="gotel-pay-btn" onClick={handlePayment}>
                    <FaLock /> Valider le paiement
                </button>

                <p className="pay-secure-text">
                    🔒 Paiement chiffré et sécurisé — Mode démonstration
                </p>
            </div>
        </div>
    );
}
