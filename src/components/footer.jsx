import React from 'react'

const links=[
    {label: 'About', href: '/about'},
    {label: 'Product', href: '/product'},
    {label: 'Our Process', href: '/out-process'},
    {label: 'Blogs', href: '/blogs'},
    {label: 'Contact Us', href: '/contact-us'},
]

const Footer = () => {
  return (
    <footer className='w-full bg-[#e0d3c8] h-auto'>
        <div className='flex flex-col items-start gap-6 px-4 py-8 sm:px-8 lg:h-35 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-0'>
            <div className='flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:gap-15'>

                <div>
                    <ul className='flex flex-wrap gap-x-5 gap-y-2'>
                        {links.map((link) =>(
                            <li key={link.label}>
                                <a href={link.href} className="text-[14px] font-['Roboto']">{link.label}</a>
                            </li>)
                        )}
                    </ul>
                </div>

            </div>
                <p className="text-[14px] font-['Roboto'] pt-4">© 2026 Himalayan Paws. All rights reserved.</p>
        </div>
    </footer>

  )
}

export default Footer;