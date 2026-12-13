import Category from './components/Category'
import Navbar from './components/Navbar'
import News from './page/News'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Navbar className= "sticky top-0 z-10" />

      <div className='sticky top-15 z-20 bg-cyan-400 max-w-280 m-auto'>
        <Category className= "py-2"/>
      </div>
      
      <News className= "pb-10" />
      <Footer/>
    </div>
  ) 
}

export default App
