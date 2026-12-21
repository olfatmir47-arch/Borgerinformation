import { useState } from "react";
import { register } from "../../Api/userApi";

function toInputDate(date) {
    if (!date) return "";

    const [year, month, day] = date;
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function Register({ onBackToLogin }) {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        birthDate: "",
        email: "",
        password: "",
        confirmPassword: "",
        streetName: "",
        number: "",
        floor: "",
        door: "",
        postalCode: "",
        cityName: "",
    });
    const [error, setError] = useState("");

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleRegister(e) {
        e.preventDefault();
        setError("");

        if (form.password !== form.confirmPassword) {
            setError("Passwords matcher ikke");
            return;
        }

        const dto = {
            firstName: form.firstName,
            lastName: form.lastName,
            birthDate: toInputDate(form.birthDate),
            email: form.email.trim(),
            password: form.password,
            address: {
                streetName: form.streetName,
                number: form.number,
                floor: form.floor,
                door: form.door,
                postalCode: form.postalCode,
                cityName: form.cityName,
            },
        };

        register(dto)
            .then(() => onBackToLogin())
            .catch(err => {
                console.error("Register error:", err);
                setError(err.message || "Kunne ikke oprette bruger");
            });
    }

    return (
        <div>
            <h1>Opret bruger</h1>
            <form onSubmit={handleRegister}>
                <input name="firstName" placeholder="Fornavn" value={form.firstName} onChange={handleChange} required />
                <input name="lastName" placeholder="Efternavn" value={form.lastName} onChange={handleChange} required />
                <input name="birthDate" type="date" value={form.birthDate} onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
                <input name="password" type="password" minLength={8} placeholder="Password" value={form.password} onChange={handleChange} required />
                <input name="confirmPassword" type="password" placeholder="Bekræft password" value={form.confirmPassword} onChange={handleChange} required />

                <h3>Adresse</h3>
                <input name="streetName" placeholder="Vejnavn" value={form.streetName} onChange={handleChange} required />
                <input name="number" placeholder="Husnummer" value={form.number} onChange={handleChange} required />
                <input name="floor" placeholder="Etage (valgfri)" value={form.floor} onChange={handleChange} />
                <input name="door" placeholder="Dør (valgfri)" value={form.door} onChange={handleChange} />
                <input name="postalCode" placeholder="Postnummer" value={form.postalCode} onChange={handleChange} required />
                <input name="cityName" placeholder="By" value={form.cityName} onChange={handleChange} required />

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit">Opret</button>
                <button type="button" onClick={onBackToLogin}>Tilbage til login</button>
            </form>
        </div>
    );
}

export default Register;