import { Navbar } from './components/Navbar/Navbar'
import { Sidebar } from './components/Sidebar/Sidebar'
import { MainFeed } from './components/MainFeed/MainFeed'
import { RightSidebar } from './components/RightSidebar/RightSidebar'
import { Footer } from './components/Footer/Footer'
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      {/* Page Container */}
      <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
        {/* The Grid */}
        <div className="w3-row">
          <Sidebar />
          <MainFeed />
          <RightSidebar />
        </div>
      </div>

      <br />

      <Footer />
    </>
  )
}

export default App
