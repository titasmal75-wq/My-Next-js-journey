'use client';

import Link from "next/link"
import "./login.css";
import { usePathname } from "next/navigation";

export default function Layout({ children }){
    const path = usePathname();

    return(
        <div className="login-layout">

            
            <nav className="login-nav" aria-label="Main navigation">
            <ul className="login-nav-links">
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/about">about</Link>
                </li>
                <li>
                    <Link href="/login">login</Link>
                </li>
            </ul>

            {
                path !== "/login/loginTeacher" ? 
                    <>
                    <h1>Condition Main</h1>
                    </> : 
                    <h1>2nd Condition Main</h1>
            }
            </nav>
            {children}
        </div>
        
    )
}