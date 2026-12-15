import {useState, useEffect} from "react";
import Users from "./Users";

export default function AdminPage({ onLogout }) {

    const [activePage, setActivePage] = useState("dashboard");

    return (
        <div>
            <h1>Admin Page</h1>

            <button onClick={onLogout}>Logout</button>
            <button onClick={() => setActivePage("dashboard")}>Dashboard</button>
            <button onClick={() => setActivePage("users")}>Users</button>
            {activePage === "dashboard" && <p>Dashboard Content</p>}

            {activePage === "users" && <Users />}
        </div>
    );
}