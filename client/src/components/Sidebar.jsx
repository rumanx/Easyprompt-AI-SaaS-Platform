import React from 'react'
import { FileText, Hash, House, Image, LogOut, SquarePen, Users } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'


// navItems is an array of objects, each representing a navigation link in the sidebar.
// Each object contains:
//   - to: the route path
//   - label: the text to display
//   - Icon: the icon component to show
// This array is used to dynamically render the sidebar navigation links.
const navItems = [
  { to: '/ai', label: 'Dashboard', Icon: House },
  { to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
  { to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash },
  { to: '/ai/generate-images', label: 'Generate Images', Icon: Image },
  { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
  { to: '/ai/community', label: 'Community', Icon: Users },
]


const Sidebar = ({sidebar, setSidebar}) => {
    const navigate = useNavigate()

    return (
        <div className={`w-60 sm:w-60 md:w-60 lg:w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center h-full overflow-y-auto 
            md:static md:translate-x-0 
            max-md:fixed max-md:top-0 max-md:left-0 max-md:h-screen max-md:z-50 max-md:w-64
            ${sidebar ? 'translate-x-0' : 'max-md:-translate-x-full'} 
            transition-all duration-300 ease-in-out`}>
            <div className='w-full pt-6'>
                <div className='flex flex-col items-center px-4 pb-5 border-b border-gray-100'>
                    <img src={assets.profile_img_1} alt="User profile" className='w-14 h-14 rounded-full object-cover' />
                    <p className='mt-2 text-sm font-medium text-gray-800'>Soumyadip Patra</p>
                </div>
                <div className='px-4 md:px-6 mt-4 text-sm text-gray-600 font-medium'>
                    {navItems.map((item)=>(
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.to == '/ai'} // Only exact match for dashboard
                            onClick={() => setSidebar(false)} // Close sidebar on link click (mobile)
                            className={({isActive}) =>
                                `px-3 py-3 md:px-3.5 md:py-2.5 flex items-center gap-3 rounded mb-1 transition-all duration-150
                                ${isActive ? 'bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white scale-100' : 'text-black hover:scale-105 hover:bg-gray-100'}
                                `
                            }
                        >
                            {({isActive}) => (
                                <>
                                    {/* Icon and label for each nav item; icon color changes if active */}
                                    <item.Icon className={`w-4 h-4 ${isActive ? 'text-white' : ''} transition-none`} />
                                    {item.label}
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>
            </div>  

            <div className='w-full border-t border-gray-200 p-3 md:p-4 px-4 md:px-5'>
                <div className='flex items-center justify-between gap-2'>
                    <div className='flex items-center gap-2 min-w-0'>
                        <img src={assets.profile_img_1} alt="User profile" className='w-9 h-9 rounded-full object-cover shrink-0' />
                        <div className='min-w-0'>
                            <p className='text-sm font-medium text-gray-800 truncate'>Soumyadip Patra</p>
                            <p className='text-xs text-gray-500'>Premium Plan</p>
                        </div>
                    </div>
                    <button
                        type='button'
                        onClick={() => navigate('/')}
                        className='p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition'
                        aria-label='Logout'
                    >
                        <LogOut className='w-4 h-4' />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Sidebar
