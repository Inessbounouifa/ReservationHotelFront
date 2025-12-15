import { useEffect, useState } from "react";
import {
    FaSearch,
    FaCalendarAlt,
    FaHotel,
    FaDoorOpen
} from "react-icons/fa";

export default function ReservationList() {

    const [clientName, setClientName] = useState("Client Test React");
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchReservations = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `http://localhost:8888/reservation-service/reservations/historique?clientName=${clientName}`
            );

            if (!response.ok) {
                throw new Error();
            }

            const data = await response.json();
            setReservations(data);

        } catch {
            setError("Impossible de charger les réservations");
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchReservations();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <section className="lux-reservations">

            <div className="lux-header">
                <h2>Mes Réservations</h2>
                <p>Historique de vos réservations</p>
            </div>

            <div className="lux-search">
                <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Nom du client"
                />
                <button onClick={fetchReservations}>
                    <FaSearch /> Rechercher
                </button>
            </div>

            {loading && <p className="lux-info">Chargement…</p>}
            {error && <p className="lux-error">{error}</p>}

            <div className="lux-grid">
                {reservations.length === 0 && !loading ? (
                    <p className="lux-info">Aucune réservation trouvée</p>
                ) : (
                    reservations.map((r) => (
                        <div key={r.id} className="lux-card">

                            <div className="lux-card-header">
                                <h3>Réservation #{r.id}</h3>
                                <span className={`lux-status ${r.status?.toLowerCase()}`}>
                                    {r.status}
                                </span>
                            </div>

                            <div className="lux-card-body">
                                <p><FaHotel /> Hôtel : {r.hotel?.nom || "Non disponible"}</p>
                                <p><FaDoorOpen /> Chambre : {r.chambreId}</p>
                                <p><FaCalendarAlt /> Du : {r.dateDebut}</p>
                                <p><FaCalendarAlt /> Au : {r.dateFin}</p>
                            </div>

                        </div>
                    ))
                )}
            </div>
        </section>
    );
}
