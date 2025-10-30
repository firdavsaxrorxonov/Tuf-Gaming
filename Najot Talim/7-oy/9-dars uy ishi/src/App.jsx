import React from 'react'
import Header from './components/Header'
import SidebarMenu from './components/Sidebar'

function App() {
  return (
    <div>
      <Header />
      <div style={{marginTop: '32px'}}>
        <SidebarMenu />
      </div>
    </div>
  )
}

export default App
