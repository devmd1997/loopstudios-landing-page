'use client'

import { SideBarContext } from "@/providers/SideBarProvider"
import { useContext } from "react"

export default function Menu() {
    const {isOpen, setIsOpen} = useContext(SideBarContext);
        return (
            <>
            <div className="hero-links">
                <a href="#">About</a>
                <a href="#">Careers</a>
                <a href="#">Events</a>
                <a href="#">Products</a>
                <a href="#">Support</a>
            </div>
            <button className="menu-button" onClick={() => setIsOpen(true)}>
                <svg width="24" height="16" xmlns="http://www.w3.org/2000/svg"><g fill="#FFF" fillRule="evenodd"><path d="M0 0h24v2H0zM0 7h24v2H0zM0 14h24v2H0z"/></g></svg>
            </button> 
            </>
        )
}
