import React, { useState } from 'react'

function Login({ onClose, onSwitchToSignup }) {
  const [error, setError] = useState("");
  const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e) => {
  e.preventDefault();
  setError("");


  const foundUser = storedUsers.find(
    (user) =>
      user.email === formData.email &&
      user.password === formData.password
  );

  if (!foundUser) {
    setError("User not found or invalid email/password");
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
  onClose();
};

  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    localStorage.setItem()
  }

  return (
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 relative">

        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-2xl text-gray-500 hover:text-gray-700"
        >
          ×
        </button>

        <div className="p-8">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Login</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Phone Number or Email"
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-orange-500"
              required
            />
            
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-orange-500"
              required
            />
            
            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded font-medium hover:bg-orange-600 transition duration-200 mt-4" onClick={formData}
            >
                
              LOGIN
            </button>
            {error && <div className="text-red-500 text-sm mt-2">{error}</div>}


          </form>

          <p className="text-center mt-4 text-gray-600 text-sm">
            Don't have an account? 
            <button 
              onClick={onSwitchToSignup}
              className="text-orange-500 font-medium hover:underline ml-1"
            >
              Sign up
            </button>
          </p>

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-gray-500 text-sm">Or, login with</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          <div className="flex gap-4 mb-8">
            <button className="flex-1 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 transition duration-200">
              Google
            </button>
            <button className="flex-1 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 transition duration-200">
              Facebook
            </button>
          </div>

          
        </div>
      </div>
    </div>
  )
}

export default Login