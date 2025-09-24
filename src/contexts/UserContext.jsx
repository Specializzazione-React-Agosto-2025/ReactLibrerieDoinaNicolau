import { createContext, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const sing_in = (obj) => setUser(obj);

  return (
    <UserContext.Provider value={{ user, sing_in }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
