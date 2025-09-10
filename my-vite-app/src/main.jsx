import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import CryptoContext from './CryptoContext';

createRoot(document.getElementById('root')).render(
  
     <CryptoContext> 
    <App />
    </CryptoContext> 

)
