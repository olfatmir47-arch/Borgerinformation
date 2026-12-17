import { useState, useEffect } from "react";
import { getAllUsers } from "../../Api/userApi";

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
    const [year, month, day] = date;
    return `${day}-${month}-${year}`;
}
  return (
    <>
{users.map((user) => (

  
        <div key={user.id}>
            <p>ID: {user.id}</p>
            <p>Name: {user.firstName} {user.lastName}</p>
            <p>Email: {user.email}</p>
            <p>Birthdate: {formatDate(user.dateOfBirth)}</p>
            <p>-----------</p>
        </div>

        ))}
    </>
  );
}