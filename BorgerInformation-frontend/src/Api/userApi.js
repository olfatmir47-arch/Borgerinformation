import { BASE_URL, fetchFromServer } from "./apiFacade";

const REGISTER_ENDPOINT = "/createuser";

export async function register(user) {
  const response = await fetch(`${BASE_URL}${REGISTER_ENDPOINT}`, {
    method: 'POST',
    headers: {  'Content-Type': 'application/json' },
    body: JSON.stringify(user),
    includeAuthOption: false
  })
  if (!response.ok) {
    if (response.status === 409) {
      throw new Error('Der findes allerede en bruger med den e-mailadresse.')
    }
    if (response.status === 400) {
      const error = await response.json()
      if (typeof error.message === 'string') {
        throw new Error(error.message)
      }
      throw new Error('Kontrollér oplysningerne, og prøv igen.')
    }
    throw new Error(`Kunne ikke oprette bruger (fejl ${response.status}). Prøv igen senere.`)
  }

  return response.json()
}

export function getAllUsers() {
  return fetchFromServer('/users')
}

export function getUserById(id) {
    return fetchFromServer(`users/${id}`);
}

export function updateUser(id, userData) {
    return fetchFromServer(`users/${id}`, {
        method: "PUT",
        body: userData
    });
}

export function deleteUser(id) {
    return fetchFromServer(`users/${id}`, {
        method: "DELETE"
    });
}
