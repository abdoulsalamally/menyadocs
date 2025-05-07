// "use client"
// import React, { useState } from 'react'
// import SideBar from './_components/SideBar'
// import Headers from './_components/Header'

// function DashboardLayout({children}) {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   return (
//     <div className="flex">
//     {/* Sidebar */}
//     <div className={`fixed inset-y-0 left-0 w-64 bg-white shadow-md transform transition-transform duration-300 ease-in-out 
//         ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
//       <SideBar />
//     </div>

//     {/* Main content */}
//     <div className="flex-1 md:ml-64">
//       {/* Header with toggle button for mobile */}
//       <Headers onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
//       <div className="p-10">
//         {children}
//       </div>
//     </div>
//   </div>
//   )
// }

// export default DashboardLayout
"use client"
import React, { useState } from 'react'
import SideBar from './_components/SideBar'
import Headers from './_components/Header'

function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex relative">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-md transform transition-transform duration-300 ease-in-out 
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <SideBar />
      </div>

      {/* Overlay for mobile: clicking this will close the sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black opacity-50 z-40 md:hidden" 
          onClick={handleCloseSidebar}
        ></div>
      )}

      {/* Main content */}
      <div className="flex-1 md:ml-64 relative z-10">
        {/* Header with toggle button for mobile */}
        <Headers onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <div className="p-10">
          {children}
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout