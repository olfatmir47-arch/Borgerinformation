import { useState, useEffect } from "react";

import { getCategories } from "../../Api/categoryApi";
import { getAllEvents, getEventsByCategory, getEventsByPostalCode } from "../../Api/eventApi";

export default function GetEvents() {
    const [events, setEvents] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        async function fetchCategories() {
            try {
                let response = await getCategories();
                setCategories(response);
            } catch (error) {
                console.error("Fejl ved hentning af kategorier:", error);
            }
        }
        fetchCategories();
    }, []);

    useEffect(() => {
        async function fetchEvents() {
            try {
                let response = await getAllEvents();
                setEvents(response);
            } catch (error) {
                console.error("Fejl ved hentning af events:", error);
            }
        }
        fetchEvents();
    }, []);

    function fetchEventsByCategory(categoryId) {
        getEventsByCategory(categoryId)
            .then(response => setEvents(response))
            .catch(error => console.error("Fejl ved hentning af events efter kategori:", error));
    }

function fetchEventsByPostalCode(postalCode) {
    const request = postalCode.trim()
        ? getEventsByPostalCode(postalCode)
        : getAllEvents();

    request
        .then(response => setEvents(response))
        .catch(error => console.error("Fejl ved hentning af events:", error));
}
function formatDate(dateTime) {
    const [year, month, day, hour, minute] = dateTime;

    return `${day}-${month}-${year} kl. ${hour}:${String(minute).padStart(2, "0")}`;
}
    return (
        <>
                    <select onChange={(e) => fetchEventsByCategory(e.target.value)}>
                        <option value="">Vælg kategori</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                    </select>
            <input
                type="text"
                placeholder="Søg efter postnummer"
                onChange={(e) => fetchEventsByPostalCode(e.target.value)}
            />
            {events.map((event) => (
                <div key={event.id}>
                    <p>ID: {event.id}</p>
                    <p>Name: {event.name}</p>
                    <p>Description: {event.description}</p>
                    <p>start: {formatDate(event.startTime)}</p>
                    <p>Slut: {formatDate(event.endTime)}</p>
                    <p>Address: {event.address.streetName} {event.address.number}, {event.address.city}, {event.address.postalCode}</p>
                    <p>-----------</p>
                </div>
            ))}
        </>
    );
}