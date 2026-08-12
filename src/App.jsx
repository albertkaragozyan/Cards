import './App.css';
import Card from './Components/Card';
import products from "./data/products";

function App() {
  return (
    <div className="App">
      <div className="flex flex-column justify-center items-baseline gap-[40px] m-[100px]">
        {products.map((product) => {
          return (<Card
            key={product.id}
            src={product.src}
            name={product.name}
            description={product.description} />
          )
        })}
      </div>
    </div>
  );
}

export default App;
