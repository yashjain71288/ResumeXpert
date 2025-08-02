import { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [formData, setFormData] = useState({});
  const [output, setOutput] = useState({ resume: '', cover: '' });

  return (
    <AppContext.Provider value={{ formData, setFormData, output, setOutput }}>
      {children}
    </AppContext.Provider>
  );
};
