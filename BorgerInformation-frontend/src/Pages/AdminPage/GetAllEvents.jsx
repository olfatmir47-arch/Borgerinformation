import { useState, useEffect } from "react";
import { getAllEventsAdmin } from "../../Api/eventApi";
import { getEventsByCategory, getEventsByPostalCode, getAllEvents } from "../../Api/eventApi";
import { getCategories } from "../../Api/categoryApi";

export default function GetAllEventsAdmin() {
    const [events, setEvents] = useState([]);
    const [categories, setCategories] = useState([]);
    const [categoryId, setCategoryId] = useState("");
    const [postalCode, setPostalCode] = useState("");

    useEffect(() => {
        async function fetchEvents() {
            try {
                let response = await getAllEventsAdmin();
                setEvents(response);
            } catch (error) {
                console.error("Fejl ved hentning af events:", error);
            }
        }
        fetchEvents();
    }, []);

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
    

        function fetchEventsByCategory(categoryId) {
            getEventsByCategory(categoryId)
                .then(response => setEvents(response))
                .catch(error => console.error("Fejl ved hentning af events efter kategori:", error));
        }
    
    function fetchEventsByPostalCode(postalCode) {
        const request = postalCode.trim()
            ? getEventsByPostalCode(postalCode)
            : getAllEventsAdmin();
    
        request
            .then(response => setEvents(response))
            .catch(error => console.error("Fejl ved hentning af events:", error));
    }
    function formatDate(dateTime) {
        const [year, month, day, hour, minute] = dateTime;
    
        return `${day}-${month}-${year} kl. ${hour}:${String(minute).padStart(2, "0")}`;
    }

    const filteredEvents = events.filter(event =>
    (!categoryId || String(event.category?.id) === categoryId) &&
    (!postalCode.trim() || event.address?.postalCode === postalCode.trim())
);
    return (
        <>
             <select value={categoryId} onChange={e => setCategoryId(e.target.value)}>
                        <option value="">Vælg kategori</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                    </select>
            <input
                value={postalCode}
                onChange={e => setPostalCode(e.target.value)}
                placeholder="Søg efter postnummer"
            />
            <button onClick={() => fetchEventsByPostalCode(postalCode)}>Søg</button>
            
            {filteredEvents.map((event) => (
                <div key={event.id}>
                    <p>ID: {event.id}</p>
                    <p>Name: {event.name}</p>
                    <p>Description: {event.description}</p>
                    <p>Date: {formatDate(event.startTime)}</p>
                    <p>End Date: {formatDate(event.endTime)}</p>
                    <p>Address: {event.address.streetName} {event.address.number}, {event.address.city}, {event.address.postalCode}</p>
                    <p>Created By: {event.createdBy}</p>
                    <p>-----------</p>
                </div>
            ))}
        </>
    );
}
