import { useState, useEffect } from "react";
import { getAllEvents } from "../../Api/eventApi";

export default function GetAllEvents() {
    const [events, setEvents] = useState([]);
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

    return (
        <>
            {events.map((event) => (
                <div key={event.id}>
                    <p>ID: {event.id}</p>
                    <p>Name: {event.name}</p>
                    <p>Description: {event.description}</p>
                </div>
            ))}
        </>
    );
}
