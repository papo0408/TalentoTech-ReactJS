import Bienvenida from "./componentes/Bienvenida";
import Layout from "./componentes/layouts/Layout";
import ItemListContainer from "./componentes/productos/itemListContainer";

const App = () => {
  return (
    <>
      <Layout>
        <h1>Tienda Denise</h1>
        <ItemListContainer />
      </Layout>
    </>
  );
}

export default App;