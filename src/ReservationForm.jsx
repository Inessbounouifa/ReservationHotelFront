import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaClipboardList } from "react-icons/fa";

export default function ReservationForm() {

    const navigate = useNavigate();

    const hotels = [
        { id: 1, nom: "Hotel Sofitel – Casablanca" },
        { id: 2, nom: "Hotel Four Seasons – Marrakech" },
        { id: 3, nom: "Marina Bay – Tanger" }
    ];

    const chambres = {
        1: [{ id: 1, numero: "101" }, { id: 2, numero: "102" }],
        2: [{ id: 3, numero: "201" }, { id: 4, numero: "202" }],
        3: [{ id: 5, numero: "301" }, { id: 6, numero: "302" }]
    };

    const [form, setForm] = useState({
        clientName: "Client Test React",
        hotelId: "",
        chambreId: "",
        dateDebut: "",
        dateFin: ""
    });

    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "hotelId") {
            setForm({ ...form, hotelId: value, chambreId: "" });
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const submitReservation = async () => {
        setError(null);

        try {
            const response = await fetch("http://localhost:8888/reservation-service/reservations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    clientName: form.clientName,
                    chambreId: Number(form.chambreId),
                    dateDebut: form.dateDebut,
                    dateFin: form.dateFin
                })
            });

            if (!response.ok) throw new Error("Erreur API : " + response.status);

            const reservation = await response.json();

            // 🔥 Redirection vers Paiement
            navigate("/payment", {
                state: { reservation }
            });

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="gotel-center">
            <form className="gotel-form">
                <h2 className="gotel-title">
                    <FaClipboardList /> Nouvelle Réservation
                </h2>

                <label>Nom du client</label>
                <input
                    className="gotel-input"
                    type="text"
                    name="clientName"
                    value={form.clientName}
                    onChange={handleChange}
                    placeholder="Nom complet"
                />

                <label>Hôtel</label>
                <select
                    className="gotel-select"
                    name="hotelId"
                    value={form.hotelId}
                    onChange={handleChange}
                >
                    <option value="">-- Choisir un hôtel --</option>
                    {hotels.map(h => (
                        <option key={h.id} value={h.id}>{h.nom}</option>
                    ))}
                </select>

                <label>Chambre</label>
                <select
                    className="gotel-select"
                    name="chambreId"
                    value={form.chambreId}
                    disabled={!form.hotelId}
                    onChange={handleChange}
                >
                    <option value="">-- Choisir une chambre --</option>
                    {form.hotelId &&
                        chambres[form.hotelId]?.map(c => (
                            <option key={c.id} value={c.id}>
                                Chambre {c.numero}
                            </option>
                        ))}
                </select>

                <label>Date début</label>
                <input
                    className="gotel-date"
                    type="date"
                    name="dateDebut"
                    value={form.dateDebut}
                    onChange={handleChange}
                />

                <label>Date fin</label>
                <input
                    className="gotel-date"
                    type="date"
                    name="dateFin"
                    value={form.dateFin}
                    onChange={handleChange}
                />

                <button className="gotel-btn" type="button" onClick={submitReservation}>
                    Créer la réservation
                </button>

                {error && <div className="gotel-error">{error}</div>}
            </form>
        </div>
    );
}
