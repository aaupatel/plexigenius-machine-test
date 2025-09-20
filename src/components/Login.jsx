import React, { useState } from 'react';

const Login = ({onLogin}) => {
    const [username, setUsername] = useState("John Doe");
    const [password, setPassword] = useState('123456');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username && password) {
            onLogin();
        }
    }

    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="p-8 shadow-lg rounded-lg w-full max-w-sm">
          <h1 className="text-2xl font-bold text-center mb-4">CRM Login</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="username"
              >
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="border rounded w-full py-2 px-3 text-gray-800"
                placeholder="Username"
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="password"
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border rounded w-full py-2 px-3 text-gray-800"
                placeholder="Password"
              />
            </div>
            <div className='flex items-center justify-center'>
                <button
                className='bg-amber-200 py-2 px-4 rounded hover:bg-amber-500'
                type='submit'
                >Sign In</button>
            </div>
          </form>
        </div>
      </div>
    );
}

export default Login;
