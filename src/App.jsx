import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductCard from './ProductCard.jsx'

//Array de productos
const product = [
    {
        id: 1,nombre: "Procesador AMD Ryzen 7 7800X3D",precio: 399.99,descripcion: "CPU de 8 núcleos y 16 hilos con tecnología 3D V-Cache, ideal para gaming de alto rendimiento."
    },
    {
        id: 2,nombre: "Tarjeta Gráfica NVIDIA GeForce RTX 4070 Super",precio: 599.99,descripcion: "GPU con 12GB de VRAM GDDR6X, excelente para jugar en 1440p con Ray Tracing y DLSS 3."
    },
    {
        id: 3,nombre: "SSD NVMe Samsung 990 Pro 2TB",precio: 179.99,descripcion: "Unidad de estado sólido con velocidades de lectura/escritura secuenciales de hasta 7,450/6,900 MB/s."
    },
    {
        id: 4,nombre: "Memoria RAM Corsair Vengeance DDR5 32GB (2x16GB) 6000MHz",precio: 119.99,descripcion: "Kit de memoria de alta velocidad optimizado para las últimas plataformas de Intel y AMD."
    },
    {
        id: 5,nombre: "Placa Base ASUS ROG Strix B650-E Gaming WiFi",precio: 329.99,descripcion: "Motherboard con socket AM5, soporte para PCIe 5.0 y Wi-Fi 6E integrado para procesadores AMD Ryzen."
    },
    {
        id: 6,nombre: "Fuente de Poder SeaSonic FOCUS GX-850, 850W 80+ Gold",precio: 159.99,descripcion: "Fuente de alimentación modular con certificación de eficiencia Gold para un rendimiento estable y seguro."
    },
    {
        id: 7,nombre: "Gabinete NZXT H5 Flow",precio: 94.99,descripcion: "Chasis ATX compacto con un panel frontal perforado para un flujo de aire óptimo y gestión de cables simplificada."
    },
    {
        id: 8,nombre: "Refrigeración Líquida Cooler Master MasterLiquid 240L Core",precio: 109.99,descripcion: "Sistema de enfriamiento líquido AIO (All-In-One) con radiador de 240mm para mantener bajas las temperaturas del CPU."
    },
    {
        id: 9,nombre: "Monitor Gaming LG UltraGear 27GP850-B 27'' QHD",precio: 379.99,descripcion: "Pantalla de 27 pulgadas, resolución 1440p (QHD), tasa de refresco de 165Hz y 1ms de tiempo de respuesta."
    },
    {
        id: 10,nombre: "Teclado Mecánico Logitech G Pro X TKL Lightspeed",precio: 199.99,descripcion: "Teclado inalámbrico tenkeyless (sin pad numérico) con interruptores intercambiables y RGB personalizable."
    }
];

function App() {
  const [count, setCount] = useState(0)

  const [min, setMin] = useState(300)
  const [max, setMax] = useState(500)

  const filteredProducts = product.filter(product => {
    return product.precio >= min && product.precio <= max;
  })

  return (
    <>

      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        <div className='card'>

        </div>

        <div className='app-container'>
          <h1>Nuestros Productos</h1>
          <div className='filter-container'>
            <label>
              Precio Minimo:
              <input
              type='number'
              value={min}
              onChange={e=> setMin(Number(e.target.value))}
              />
            </label>
            <label >
              Precio maximo:
              <input
              type='number'
              value={max}
              onChange={e=>setMax(Number(e.target.value))} 
              />
            </label>
          </div>

          <div className='product-list'>
            {filteredProducts.map(product=>(
            <ProductCard
            key={product.id}
            name={product.nombre}
            price={product.precio}
            description={product.descripcion}
            />
          ))}
          </div>
        </div>

        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}


export default App
