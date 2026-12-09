import React, { useContext } from 'react';

export const HeaderCollapseContext = React.createContext(0);

export const useHeaderCollapseVersion = () => {
  return useContext(HeaderCollapseContext);
};
