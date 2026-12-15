import { useState, useEffect } from "react";
import { getAllUsers } from "../../apiFacade";

export default function Users() {
    const [users, setUsers] = useState([]);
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
    const year = date.substring(0, 4);
    const month = date.substring(4, 6);
    const day = date.substring(6, 8);

    return `${day}-${month}-${year}`;
}
  return (
    <>
{users.map((user) => (

  
        <div key={user.id}>
            <p>ID: {user.id}</p>
            <p>Name: {user.firstName} {user.lastName}</p>
            <p>Email: {user.email}</p>
            <p>Birthdate: {user.dateOfBirth}</p>
        </div>

        ))}
    </>
  );
}