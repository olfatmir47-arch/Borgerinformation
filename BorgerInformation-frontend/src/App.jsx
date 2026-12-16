import { useState, useEffect, useCallback} from 'react'

import './App.css'
import Login from './Pages/LoginAndRegister/Login'
import { loggedIn, unpackToken } from './Api/apiFacade'
import Home from './Pages/UserPage/Home'
import Users from './Pages/AdminPage/Users'
import AdminPage from "./Pages/AdminPage/AdminPage";

function App() {

  const logout = useCallback(() => {
    localStorage.removeItem("jwtToken");
    setIsLoggedIn(false);
    setUserRole(null);
}, []);

const [isLoggedIn, setIsLoggedIn] = useState(loggedIn());
const [userRole, setUserRole] = useState(() => {
    if (!loggedIn()) return null; 
    
    try{
        return unpackToken().roles[0] ?? null;
    } catch  {
        return null;
    }
});

function handleLoginSuccess(role) {
    setUserRole(role);
    setIsLoggedIn(true);
}

useEffect(() => {
    if (!isLoggedIn) return;

    let timeout;

    function resetTimer() {
        clearTimeout(timeout);

        timeout = setTimeout(() => {
            logout();
        }, 15 * 60 * 1000);
    }

    const events = [
        "mousemove",
        "mousedown",
        "keydown",
        "scroll",
        "touchstart"
    ];

    events.forEach(event => {
        window.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
        clearTimeout(timeout);

        events.forEach(event => {
            window.removeEventListener(event, resetTimer);
        });
    };

}, [isLoggedIn, logout]);


return (
    <>
        {!isLoggedIn ? (
            <Login onLoginSuccess={handleLoginSuccess} />
        ) : userRole === "ADMIN" ? (
            <AdminPage onLogout={logout} />
        ) : userRole === "USER" ? (
            <Home onLogout={logout} />
        ) : (
            <p>Ukendt brugerrolle</p>
        )}
    </>
);
}

export default App