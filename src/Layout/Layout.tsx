  
import { Outlet } from 'react-router-dom'
import NavBar from '../components/NavBar/NavBar'

export default function Layout() {
  return (
    <>
    <header>Header</header>
    <NavBar/>
    <Outlet></Outlet>
    <footer>Footer</footer> 
     </>
  )
}
