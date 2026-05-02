import React, { useState } from 'react';
import "./Auth.css";

function Login() {
  // Define relevant state variables for login form
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');

  const handleSubmit = e => {
    // Implement logic to print it on console and success on alert
    e.preventDefault(); 
    console.log('Login Attempt:', { email, password });
    setEmail({email: ''});  
    setPassword({password: ''});
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
     <h2>Login</h2>
     <form onSubmit={handleSubmit}>
        <input value ={email} 
        onChange={e => setEmail(e.target.value)} 
        placeholder="Email"
        type="email" 
        required 
        />
        <input value ={password} 
        onChange={e => setPassword(e.target.value)} 
        placeholder="Password" 
        type="password" 
        required 
        />

        <button>Submit</button>
     </form>

      </div>
    </div>
  );
}

export default Login;