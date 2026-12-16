import { fetchFromServer } from "./apiFacade";

export function createEvent(eventData) {
    return fetchFromServer('events', {
        method: "POST",
        body: eventData
    });
}

export function getMyEvents() {
    return fetchFromServer('events/myEvents');
}

export function getAllEvents() {
    return fetchFromServer('events');
}
