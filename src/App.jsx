import {BrowserRouter,Routes,Route} from "react-router-dom"
import Error from "./routes/Error"
import Home from "./routes/Home"
import Produto from "./routes/Produto"
import Nav from "./components/Nav"
import Footer from "./components/Footer"
import Cliente from "./routes/Cliente"

function App() {

  return (
    //Habilita a navegação por rotas na aplicação
    <BrowserRouter>
    {/* chamando o nav*/}
    <Nav/>
    <main>
      {/* gerencia a exibição dos componentes com base na URL*/}
      <Routes>

        {/*Rota para chamar o Error*/}
        <Route path="*" element={<Error/>}/> 

        {/*Rota para chamar o Home*/}
        <Route path="/" element={<Home/>}/>

        {/*Rota para chamar o Produto*/}
        <Route path="/Produto" element={<Produto/>}/>

        <Route path="/Cliente" element={<Cliente/>}/>


      </Routes>
    </main>
    {/*Chamando o Footer*/}
    <Footer/>
      
    </BrowserRouter>
  )
}

export default App
