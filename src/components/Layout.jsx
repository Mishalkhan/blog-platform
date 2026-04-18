import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const Layout = ({ children, search, setSearch }) => {
  return (
    <div className="overflow-x-hidden">
    <Navbar search={search} setSearch={setSearch} />
      <div className='min-h-screen'>
      {children && React.cloneElement(children, { search })}
      </div>
    <Footer/>
    </div>
  )
}

export default Layout
