'use client'
import { useContext, useEffect } from "react"
import Image from "next/image";
import { SideBarContext } from "@/providers/SideBarProvider";

export default function SideBar () {
    const {isOpen, setIsOpen} = useContext(SideBarContext);

    useEffect(() => {
        if (isOpen) {
            // Prevent scrolling on the body when the sidebar is open
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup function to reset the style when the component unmounts
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return <>
        {isOpen && <aside>
            <div className="nav-menu-container">
                <div className="nav-menu-header">
                    <Image src={'/logo.svg'} width={144} height={24} alt={"logo"}/>
                    <button onClick={() => setIsOpen(false)}>
                        <Image src={'/icon-close.svg'} width={24} height={24} alt={"close"} />
                    </button>
                </div>
                <ul className="nav-menu-links">
                    <li>About</li>
                    <li>Careers</li>
                    <li>Events</li>
                    <li>Products</li>
                    <li>Support</li>
                </ul>
            </div>
        </aside>}
    </>
}