import {useState} from "react"
import CreateEvent from "./CreateEvent";
import MyEvents from "./MyEvents";

function Home({ onLogout }) {
 const [showCreateEvent, setShowCreateEvent] = useState(false);



    return (
        <div>
            <h1>Welcome to BorgerInformation</h1>

            <button type="button" onClick={() => setShowCreateEvent(prev => !prev)}>
                {showCreateEvent ? "Luk" : "Opret event"}
            </button>

            {showCreateEvent && <CreateEvent />}
                    <>
            <h1>Mine events</h1>
            <MyEvents />
        </>
            <button onClick={onLogout}>
                Logout
            </button>
        </div>
    )
}

export default Home