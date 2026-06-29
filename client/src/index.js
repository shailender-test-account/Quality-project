import React from 'react';
import ReactDOM from 'react-dom/client';
import "./index.css"

import App from './App';
import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import router from './router.js';
import Store from './redux/Store.js';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={Store}>
      <RouterProvider router={router} />
    </Provider>
    
  </React.StrictMode>
);


