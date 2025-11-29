import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './store/store.js'
import { Provider } from 'react-redux'
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    {/* Provider se pata chalta hai ki store bana hai baki sab childrens isko main me rakhne se access kar sakte hai globall declare kiya */}
    <App />
  </Provider>  
)
