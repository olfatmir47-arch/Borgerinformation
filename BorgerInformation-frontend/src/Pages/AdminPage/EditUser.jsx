import { useState } from "react";
import { updateUser } from "../../Api/userApi";

export default function EditUser({ user, onSaved }) {

function toInputDate(date) {
    if (!date) return "";

    const [year, month, day] = date;
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

    const [formData, setFormData] = useState({
        firstName: user?.firstName || "",
        lastName: user?.lastName || "",
        email: user?.email || "",
        streetName: user?.address?.streetName || "", 
        number: user?.address?.number || "",
        floor: user?.address?.floor || "",
        door: user?.address?.door || "",
        postalCode: user?.address?.postalCode || "",
        city: user?.address?.city || "",
        dateOfBirth: toInputDate(user?.dateOfBirth) || "",
    });





    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();    
    
        const [year, month, day] = formData.dateOfBirth.split("-");

        const dto = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        birthDate: `${day}-${month}-${year}`,
        address: {
            streetName: formData.streetName,
            number: formData.number,
            floor: formData.floor,
            door: formData.door,
            postalCode: formData.postalCode,
            cityName: formData.city,
                },
        };
            try {
                await updateUser(user.id, dto);
                await onSaved();
                console.log("Brugeren blev opdateret");
            } catch (error) {
                console.error("Kunne ikke opdatere bruger:", error);
            }
    }

    

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
            />
            <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
            />
            <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
            />
            <input
                type="text"
                name="streetName"
                value={formData.streetName}
                onChange={handleChange}
            />
            <input
                type="text"
                name="number"
                value={formData.number}
                onChange={handleChange}
            />
            <input
                type="text"
                name="floor"
                value={formData.floor}
                onChange={handleChange}
            />
            <input
                type="text"
                name="door"
                value={formData.door}
                onChange={handleChange}
            />
            <input
                type="text"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
            />
            <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
            />
            <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
            />
            <button type="submit">Update User</button>
        </form>
    );
}