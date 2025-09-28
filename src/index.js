import React from 'react';
import ReactDOM from 'react-dom/client';
// Standard CSS import for styling
import './index.css'; 
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
// These imports require 'store' and 'persistor' to be NAMED exports in ./store/store.js
import { store, persistor } from './store/store'; 
import App from './App';


const root = ReactDOM.createRoot(document.getElementById('root'));

// Use React.StrictMode for development checks and warnings
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
