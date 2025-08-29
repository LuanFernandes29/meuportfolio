import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Inicio from './paginas/Inicio';
import PaginaPadrao from './componentes/PaginaPadrao';
import SobreMim from './paginas/SobreMim';
import Projetos from 'paginas/Projetos';
import Tecnologia from 'paginas/Tecnologia';
import NotFound from 'paginas/NotFound';

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
      


        <Route path='/' element={<PaginaPadrao />}>
          <Route path='/' element={<Inicio />} />
          <Route path='/sobremim' element={<SobreMim/>}/>
          <Route path='/tecnologias' element={<Tecnologia/>}/>
          <Route path='/projetos' element={<Projetos/>}/>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
export default AppRoutes;
