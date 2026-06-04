import React from 'react'

export default function Header() {
    
  return (
    <>
    <header className='header'>
     <Logo/>   
     <Navbaar/> 
     </header>
    
    </>
  )
}
function Logo(){
    return(
        <div className='logo'>
        <img src="./vite.svg" alt="Logo" />
        </div>
    )
}
 function Navbaar(){

    return(
        <>
        <ul className='navBaar'>
            <li><a href='#'>Home</a> </li>
            <li> <a href='#'>AboutUs</a></li>
            <li> <a href='#'>Contacts</a></li>
            <li> <a href='#'>Blogs</a></li>
        </ul>
        </>
    )
 }