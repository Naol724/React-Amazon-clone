import React, { useEffect, useContext } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { DataContext } from './Components/DataProvider/DataProvider';
import Routing from './Router';
import { Type } from './Utility/action.Type';
import { auth } from './Utility/firebase';

function App() {
  const [, dispatch] = useContext(DataContext);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      dispatch({
        type: Type.SET_USER,
        user: authUser || null,
      });
    });

    return () => unsubscribe();
  }, [dispatch]);

  return <Routing />;
}

export default App;
