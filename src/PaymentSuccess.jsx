import { useLocation, useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

export default function PaymentSuccess() {
    const location = useLocation();
    const navigate = useNavigate();
    const reservation = location.state?.reservation;

    return (
        <section className="card success-card">
            <FaCheckCircle className="success-icon" />
            <h2>Paiement Réussi ✔</h2>

            {reservation && (
                <>
                    <p>Réservation ID : {reservation.id}</p>
                    <p>Client : {reservation.clientName}</p>
                    <p>Statut : <strong>{reservation.status}</strong></p>
                </>
            )}

            <button className="primary-btn" onClick={() => navigate("/")}>
                Retour à l'accueil
            </button>
        </section>
    );
}
