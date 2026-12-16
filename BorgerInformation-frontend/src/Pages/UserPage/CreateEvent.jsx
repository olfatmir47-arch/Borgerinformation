import { useState, useEffect } from "react"

import { createEvent } from "../../Api/eventApi";
import { getCategories } from "../../Api/categoryApi";


function formatDateTime(value) {
    const [date, time] = value.split("T");
    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year} ${time}`;
}

function CreateEvent() {

const [form, setForm] = useState({
    name: "",
    description: "",
    startTime: "",
    endTime: "",
    categoryId: "",
    streetName: "",
    number: "",
    floor: "",
    door: "",
    postalCode: "",
    cityName: ""
    
});
const [error, setError] = useState("");
const [categories, setCategories] = useState([]);
useEffect(() => {
    getCategories()
        .then(data => setCategories(data))
        .catch(err => console.error("Failed to fetch categories:", err));
}, []);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleCreateEvent(e) {
        e.preventDefault();
            setError("");
    
    
const dto = {
    name: form.name,
    description: form.description,
    startTime: formatDateTime(form.startTime),
    endTime: formatDateTime(form.endTime),
    categoryId: Number(form.categoryId),
    address: {
        streetName: form.streetName,
        number: form.number,
        floor: form.floor,
        door: form.door,
        postalCode: Number(form.postalCode),
        cityName: form.cityName
    }
};
    createEvent(dto)
        .then(() => {
            alert("Event oprettet!");
        })
        .catch(err => {
            console.error("Create event error:", err);
            setError(err.message || "Kunne ikke oprette event");
        });
        }

        return (
            <div>
                <h1>Opret event</h1>
                <form onSubmit={handleCreateEvent}>
                    <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
                    <input type="text" name="description" placeholder="Description" value={form.description} onChange={handleChange} />
                    <input type="datetime-local" name="startTime" step="900" min="2026-01-01T00:00" placeholder="Start Time" value={form.startTime} onChange={handleChange} />
                    <input type="datetime-local" name="endTime" step="900" min="2026-01-01T00:00" placeholder="End Time" value={form.endTime} onChange={handleChange} />
                    <select required name="categoryId" value={form.categoryId} onChange={handleChange}>
                        <option value="">Select Category</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                    </select>
                    <input type="text" name="streetName" placeholder="Street Name" value={form.streetName} onChange={handleChange} />
                    <input type="text" name="number" placeholder="Number" value={form.number} onChange={handleChange} />
                    <input type="text" name="floor" placeholder="Floor" value={form.floor} onChange={handleChange} />
                    <input type="text" name="door" placeholder="Door" value={form.door} onChange={handleChange} />
                    <input type="number" name="postalCode" placeholder="Postal Code" value={form.postalCode} onChange={handleChange} />
                    <input type="text" name="cityName" placeholder="City Name" value={form.cityName} onChange={handleChange} />

                    {error && <p role="alert">{error}</p>}

                    <button type="submit">Create Event</button>
                </form>         
            </div>
                )
    }
export default CreateEvent