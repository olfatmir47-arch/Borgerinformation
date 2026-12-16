import {useState, useEffect} from "react";
import Users from "./Users";
import Categories from "./Categories";
import GetAllEvents from "./GetAllEvents";

export default function AdminPage({ onLogout }) {

    const [activePage, setActivePage] = useState("dashboard");

    return (
        <div>
            <h1>Admin Page</h1>

            <button onClick={onLogout}>Logout</button>
            <button onClick={() => setActivePage("dashboard")}>Dashboard</button>
            <button onClick={() => setActivePage("events")}>Events</button>
            <button onClick={() => setActivePage("users")}>Users</button>
            <button onClick={() => setActivePage("categories")}>Categories</button>
            
            {activePage === "dashboard" && <p>Dashboard Content</p>}
            {activePage === "events" && <GetAllEvents />}
            {activePage === "users" && <Users />}
            {activePage === "categories" && <Categories/>}
        </div>
    );
}