import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SearchBar from '../Componets/searchBar'
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SearchBar />

  </StrictMode>,
)

