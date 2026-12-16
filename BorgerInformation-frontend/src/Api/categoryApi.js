import { fetchFromServer } from "./apiFacade";

export function getCategories() {
    return fetchFromServer("categories");
}

export function createCategory(category) {
    return fetchFromServer("createCategory", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(category)
    });
}

export function deleteCategory(id) {
    return fetchFromServer(`categories/${id}`, {
        method: "DELETE"
    });
}

