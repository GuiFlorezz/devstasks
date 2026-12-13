import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Sidebar from  './components/sidebar'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />

      <div className='app-layout'>
        <Sidebar/>

        <Dashboard/>
      </div>
    </div>
  )
}


export default App
