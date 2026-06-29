import React from 'react'
import { Outlet } from "react-router-dom"

import "./../styles/main.css"
import Adminsidebar from '../features/admin/Adminsidebar'
import Adminheader from '../features/admin/Adminheader'

const AdminLayout = () => {
  return (
    <div id='qa-root'>
      <Adminsidebar />
      <div className='' id='qa-main'>
        <Adminheader />
        <div id='qa-content'>
          <Outlet />
        </div>

      </div>

    </div>
  )
}

export default AdminLayout;