import { UserButton } from '@clerk/nextjs'
import React from 'react'
import { Menu } from "lucide-react"; 

function Header({ onToggleSidebar }) {
  return (
    <header className="flex items-center p-4 bg-gray-100">
      <div className="md:hidden">
        <button onClick={onToggleSidebar}>
          <Menu size={24} />
        </button>
      </div>
      <div className="flex-1" />
      <div>
        <UserButton/>
      </div>
    </header>
  )
}

export default Header