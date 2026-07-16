import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/index.css'

// HashRouter (URLs like /#/login) is used instead of BrowserRouter because
// static hosts like GitHub Pages have no server to rewrite unknown paths
// back to index.html. HashRouter needs no server configuration at all,
// so it works the same on GitHub Pages, Netlify, Vercel, or any static host.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
