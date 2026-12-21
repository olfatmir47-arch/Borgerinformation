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
    const errorText = await response.text().catch(() => '')
    throw new Error(`Registration failed: ${response.status} ${errorText}`.trim())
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
        body: JSON.stringify(userData)
    });
}

export function deleteUser(id) {
    return fetchFromServer(`users/${id}`, {
        method: "DELETE"
    });
}
