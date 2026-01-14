import { NavDiggy } from '../Header/NavDiggy'
import { Footer } from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import { Body } from '../Hero/Body'

export const Layout = () => {
  return (
      <>
          <NavDiggy />
          <Outlet />
          <Footer />
      </>
  )
}
