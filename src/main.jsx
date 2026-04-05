import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import Body from './components/Body.jsx'
import appStore from './utils/appStore.js'

createRoot(document.getElementById('root')).render(
<Provider store={appStore}><Body/></Provider>

)
