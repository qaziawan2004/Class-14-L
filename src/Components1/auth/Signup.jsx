import React, { useState } from 'react'

function Signup({ onClose, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const [agreeTerms, setAgreeTerms] = useState(false)

 const handleSubmit = (e) => {
  e.preventDefault();
  if (formData.password !== formData.confirmPassword) {
    alert("Passwords don't match!");
    return;
  }
  if (!agreeTerms) {
    alert("Please agree to the Terms & Conditions");
    return;
  }

  // Get existing users from localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if email already exists
  if (users.some(u => u.email === formData.email)) {
    alert("Email already registered");
    return;
  }

  users.push(formData); // Add new user
  localStorage.setItem("users", JSON.stringify(users));

  // Auto-login user
  localStorage.setItem("currentUser", JSON.stringify(formData));
  localStorage.setItem(`cart_${formData.email}`, JSON.stringify([])); // empty cart for this user

  alert("Signup successful! You are now logged in.");
  onClose(); // close modal
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
        return( 

  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
  <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 relative">

        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-2xl text-gray-500 hover:text-gray-700"
        >
          ×
        </button>

        <div className="p-8">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Sign Up</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
            
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
            
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
            
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password (min. 6 characters)"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
              minLength="6"
            />
            
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
            
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                required
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the <button className="text-orange-500 hover:underline">Terms & Conditions</button> and <button className="text-orange-500 hover:underline">Privacy Policy</button>
              </label>
            </div>
            
            <button
              type="submit"
               className="w-full bg-orange-500 text-white py-2 text-sm rounded font-medium hover:bg-orange-600 transition mt-4"
            >
              Create Account
            </button>
          </form>
          

          <p className="text-center mt-4 text-gray-600 text-sm">
            Already have an account? 
            <button className="text-orange-500 font-medium hover:underline" 
              onClick={onSwitchToLogin}>Login</button>
          </p>

          

          
        </div>
      </div>
    </div>
        )
}
export default Signup