import Category from './components/Category'
import Navbar from './components/Navbar'
import News from './page/News'

const App = () => {
  return (
    <div>
      <Navbar />
      <Category className= "py-10"/>
      <News />
    </div>
  )
}

export default App
