import React from 'react'
import Image from 'next/image';
import { FiPlus } from "react-icons/fi";

export default function page() {
    return (
        <>
            <div className='header_section'>
                <div className='container'>
                    <div className='navbar'>
                        <div className='nav_01'>
                            <Image
                                src="/assets/logo_01.png"
                                alt=""
                                width={64}
                                height={64}
                            />
                            <a href='#'>Sanskar</a>
                        </div>
                        <div className='nav_02'>
                            <ul>
                                <li><a href='#'>Home<FiPlus /></a></li>
                                <li><a href='#'>Pages<FiPlus /></a></li>
                                <li><a href='#'>Team<FiPlus /></a></li>
                                <li><a href='#'>Services<FiPlus /></a></li>
                                <li><a href='#'>Blogs<FiPlus /></a></li>
                                <li><a href='#'>Contact Us</a></li>
                            <a className='btn_nav' href='#'>Appointment</a>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

