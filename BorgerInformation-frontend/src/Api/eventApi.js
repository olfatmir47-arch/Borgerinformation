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

export function getEventsByCategory(categoryId) {
    return fetchFromServer(`events/category/${categoryId}`);
}

export function getEventsByPostalCode(postalCode) {
    return fetchFromServer(`events/getByPostalCode/${postalCode}`);
}

export function getAllEventsAdmin() {
    return fetchFromServer('events/admin');
}
