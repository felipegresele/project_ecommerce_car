import { BrowserRouter, Route, Routes } from "react-router-dom";
import ListaCarros from "./pages/lista-carro/lista-carros";
import { FormAdicionarCarro } from "./pages/lista-carro/adicionar-carro";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/list" element={<ListaCarros />} />
        <Route path="/add" element={<FormAdicionarCarro />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
