import { useState, useEffect } from "react";
import { getMyEvents } from "../../Api/eventApi";

function MyEvents() {
    const [events, setEvents] = useState([]);
    useEffect(() => {

        async function fetchEvents() {
            try {
                let response = await getMyEvents();

                setEvents(response);
            }catch (error) {
                console.error("Error fetching events:", error);
    }
        }
        fetchEvents();
    }, []);

    
function formatDate(dateTime) {
    const [year, month, day, hour, minute] = dateTime;

    return `${day}-${month}-${year} kl. ${hour}:${String(minute).padStart(2, "0")}`;
}
return (
    <>
        {events.map(event => {

            return (
                <div key={event.id}>
                    <p>Name: {event.name}</p>
                    <p>Beskrivelse: {event.description}</p>
                    <p>Kategori: {event.category.name}</p>
                    <p>Start: {formatDate(event.startTime)}</p>
                    <p>Slut: {formatDate(event.endTime)}</p>
                    <p>Adresse: {event.address.streetName} {event.address.number}, {event.address.floor}. {event.address.door}, {event.address.postalCode} {event.address.city}</p>
                </div>
            );
        })}
    </>
);
}

export default MyEvents