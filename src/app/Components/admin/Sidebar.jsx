import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBox, faChartBar, faCog, faDashboard, faShoppingCart, faUsers } from '@fortawesome/free-solid-svg-icons'
import Link from 'next/link'
import Product from '@/app/(Admin)/admin/product/page'

const Sidebar = () => {
    return (
        <div className='sidebar h-screen  sticky top-0 overflow-y-auto'>
            <h1 className='text-2xl font-bold  mt-4 text-center'>Admin </h1>
            <ul className='mt-8 flex flex-col gap-2 justify-center items-start'>
                <li className='px-4 py-2  cursor-pointer' ><Link href="/admin/dashboard"><FontAwesomeIcon icon={faDashboard} /> Dashboard</Link></li>
                <li className='px-4 py-2  cursor-pointer'><Link href="/admin/category" ><FontAwesomeIcon icon={faBox} /> Categories</Link></li>
                <li className='px-4 py-2  cursor-pointer'><Link href="/admin/product"><FontAwesomeIcon icon={faBox} /> Products</Link></li>
                <li className='px-4 py-2  cursor-pointer'><FontAwesomeIcon icon={faShoppingCart} /> Orders</li>
                <li className='px-4 py-2  cursor-pointer'><FontAwesomeIcon icon={faUsers} /> Customers</li>
                <li className='px-4 py-2  cursor-pointer'><FontAwesomeIcon icon={faChartBar} /> Reports</li>
                <li className='px-4 py-2  cursor-pointer'><FontAwesomeIcon icon={faCog} /> Settings</li>
            </ul>
        </div>
    )
}

export default Sidebar
