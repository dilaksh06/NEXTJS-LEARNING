import React from 'react'
import Link from 'next/link'
export default function Navbar() {
    const navTag = [
        { id: 1, name: "Home", link: "", },
        { id: 2, name: "About", link: "About" },
        { id: 3, name: "Login", link: "login" }]
    return (
        <>
            <section>
                <div className='flex justify-between p-3'>
                    <div>
                        Logo
                    </div>
                    <div>
                        {
                            <ul className='flex'>
                                {
                                    navTag.map((item) => {
                                        return <li key={item.id} className='mx-4'>
                                            <Link href={`/${item.link}`}>
                                                {item.name}
                                            </Link>

                                        </li>
                                    })

                                }

                            </ul>
                        }
                    </div>
                </div>
            </section>
        </>
    )
}
