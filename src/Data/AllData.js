import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react';

 export const apiValue = createContext();

function ALLData({children}) {
    const [api,setApi] = useState([]);
    useEffect(()=>{
     axios.get('/assets/js/Api.json')   
     .then ((result)=>{
      setApi(result.data.products)

     } );
    },[]);
  return (
  <apiValue.Provider value={api}>
    {children}
  </apiValue.Provider>
  );
}

export default ALLData;
