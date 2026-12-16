import { useState } from "react";
import {login, unpackToken} from "../../Api/apiFacade";
import Register from "./Register";

function Login({ onLoginSuccess}) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showRegister, setShowRegister] = useState(false);

function handleLogin(e) {
    e.preventDefault();
    setError("");

    login({
        email,
        password
    })
    .then(data => {
        console.log("Login successful", data);
        const user = unpackToken();
        onLoginSuccess(user.roles[0]);
    })
    .catch(error => {
        console.error("Login error:", error);
        setError("Forkert email eller password");
    });
}

   if (showRegister) {
        return <Register onBackToLogin={() => setShowRegister(false)} />;
    }

    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit">Login</button>

                <button type="button" onClick={() => setShowRegister(true)}>
                    Register
                </button>
            </form>
        </div>
    );
}


export default Login;