
import React, { createContext, useState, useEffect } from 'react'
import { getLocalStorage, setLocalStorage } from '../util/localStrorage'

export const AuthContext = createContext()

function AuthProvider({ children }) {
  const [employees, setEmployees] = useState([]);

    useEffect(() => {
    const data = getLocalStorage();
    setEmployees(data.employees || []);
  }, []);


  return (
    <AuthContext.Provider value={{employees,setEmployees}}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider

// import React, { createContext, useState, useEffect } from "react";
// import { getLocalStorage, setLocalStorage } from "../util/localStrorage";

// export const AuthContext = createContext();

// function AuthProvider({ children }) {
//   const [employees, setEmployees] = useState([]);

//   useEffect(() => {
//     setLocalStorage();
//     const data = getLocalStorage();
//     setEmployees(data.employees || []);
//   }, []);

//   return (
//     <AuthContext.Provider value={{ employees, setEmployees }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export default AuthProvider;
