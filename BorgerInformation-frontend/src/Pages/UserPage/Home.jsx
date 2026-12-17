import {useState} from "react"
import CreateEvent from "./CreateEvent";
import MyEvents from "./MyEvents";
import GetEvents from "./GetEvents";

function Home({ onLogout }) {

 const [activePage, setActivePage] = useState("dashboard"); 



    return (
        <div>
            <h1>Welcome to BorgerInformation</h1>
            <button onClick={() => setActivePage("dashboard")}>dashboard</button>
            <button onClick={() => setActivePage("createEvent")}>Opret event</button>
            <button onClick={() => setActivePage("myEvents")}>Mine events</button>
            <button onClick={onLogout}>Logout</button>

            {activePage === "dashboard" && <h2>Dashboard</h2>}
            {activePage === "createEvent" && <CreateEvent />}
            {activePage === "myEvents" && <MyEvents />}
            <h2>Events</h2>
            <GetEvents />

        </div>
    )
}

export default Home