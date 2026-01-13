// import React from 'react'
// function Header({ onLoginClick, onSignupClick }) {
    

// return(
//     <>
//     <div id="ht" className="bg-[#F85606] fixed top-0 w-full" >
//         <div>
//             <header >
//                 <ul className="flex justify-end space-x-6 text-white font-mono text-xs font-bold px-17">
//                     <li>SAVE MORE ON APP</li>
//                     <li>SELL ON DARAZ</li>
//                     <li>HELP & SUPPORT</li>
//                     <button onClick={onLoginClick}
//             className="text-gray-700 hover:text-orange-500 text-sm font-medium"
//           >LOGIN</button>
//                     <button onClick={onSignupClick}
//             className="text-gray-700 hover:text-orange-500 text-sm font-medium"
//            >SIGNUP</button>
//                     <li className="w-30">زبان تبدیل کریں</li>
//                 </ul>
//                 <div className="flex py-5 justify-center  ">
//                     <img src="./src/assets/daraz logo.png" alt="daraz-logo"  className="w-30 h-10 mr-10 ml-10"/>
//                     <input type="search" placeholder="Search in Daraz" className=" w-2xl h-12 bg-white px-4 mr-96 rounded"/>
//                 {/* <img src="./assets/cart-shopping-solid-full.svg" /> */}
//                 <i><cary-shopping-solid-full ></cary-shopping-solid-full></i>
//                 </div>
//                 <div></div>
//                 <div></div>
//             </header>
//         </div>
//     </div>
//     </>
// )
// }

// export default Header

///////////////////////////
import React from 'react'
function Header({ onLoginClick, onSignupClick }) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const cart = currentUser
  ? JSON.parse(localStorage.getItem(`cart_${currentUser.email}`)) || []
  : [];

  return(
    <>
      <div id="ht" className="bg-[#F85606] fixed top-0 w-full z-50">
        <div className="container mx-auto">
          <header>
            <ul className="flex justify-end space-x-6 text-white text-xs font-medium py-2">
              <li className="hover:text-gray-200 cursor-pointer">SAVE MORE ON APP</li>
              <li className="hover:text-gray-200 cursor-pointer">SELL ON DARAZ</li>
              <li className="hover:text-gray-200 cursor-pointer">HELP & SUPPORT</li>
              <button onClick={onLoginClick} className="hover:text-gray-200">
                LOGIN
              </button>
              <button onClick={onSignupClick} className="hover:text-gray-200">
                SIGNUP
              </button>
              <li className="hover:text-gray-200 cursor-pointer">زبان تبدیل کریں</li>
            </ul>
            
            <div className="flex items-center justify-between py-4">
              <img 
                src="/src/assets/daraz logo.png" 
                alt="daraz-logo"  
                className="h-10"
              />
              
              <div className="flex-1 max-w-2xl mx-8">
                <div className="relative">
                  <input 
                    type="search" 
                    placeholder="Search in Daraz" 
                    className="w-full h-12 bg-white px-4 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-orange-300"
                  />
                  <button className="absolute right-0 top-0 h-12 bg-orange-600 text-white px-6 rounded-r-lg hover:bg-orange-700">
                    Search
                  </button>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 relative">
                 <button className="text-white relative">
                   <i>🛒</i>
                      {cart.length > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                       {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                    )}
                </button>
              </div>
            </div>
          </header>
        </div>
      </div>
      <div className="h-28"></div> 
    </>
  )
}

export default Header