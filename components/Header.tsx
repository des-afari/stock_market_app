import React from 'react'
import Link from "next/link";

const Header = () => {
    return (
        <header className="sticky top-0 bg-gray-500">
            <div className="header-wrapper">
                <Link href="/">
                    <p className="cursor-pointer">Calisto</p>
                </Link>
            </div>
        </header>
    )
}
export default Header
