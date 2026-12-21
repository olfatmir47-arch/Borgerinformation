import { useState, useEffect } from "react";
import { getAllUsers } from "../../Api/userApi";
import EditUser from "./EditUser";

export default function Users() {
    const [users, setUsers] = useState([]);
    const [user, setUser] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {

        async function fetchUsers() {

            try {
                let response = await getAllUsers();

                setUsers(response);
            } catch (error) {
                console.error("Fejl ved hentning af brugere:", error);
            }
        }

        fetchUsers();
    }, []);


function formatDate(date) {
    const [year, month, day] = date;
    return `${day}-${month}-${year}`;
}

async function handleUserSaved() {
    try {
        const updatedUsers = await getAllUsers();
        setUsers(updatedUsers);
        setSelectedUser(null);
    } catch (error) {
        console.error("Brugeren blev gemt, men listen kunne ikke opdateres:", error);
    }
}
  return (
    <>
{users.map((user) => (

  
        <div key={user.id}>
            <p>ID: {user.id}</p>
            <p>Name: {user.firstName} {user.lastName}</p>
            <p>Email: {user.email}</p>
            <p>Birthdate: {formatDate(user.dateOfBirth)}</p>
            <button onClick={() => setSelectedUser(user)}>Edit User</button>
            {selectedUser?.id === user.id && (
                <EditUser user={user} onSaved={handleUserSaved} />
            )}
            <p>-----------</p>
        </div>

        ))}
    </>
  );
}