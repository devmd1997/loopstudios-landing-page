'use client'
import Image from "next/image";
import Menu from "./Menu";

export default function NavigationHeader() {
    return (
        <nav>
            <Image src={'logo.svg'} width={144} height={24} alt="logo" />
            <Menu />
        </nav>
    )
}