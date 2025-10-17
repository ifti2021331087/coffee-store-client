import { useLoaderData } from 'react-router-dom'
import './App.css'
import CoffeeCard from './Components/CoffeeCard';
import { useState } from 'react';
import Header from './Components/Header';

function App() {

  const loadedCoffees = useLoaderData();
  const [coffees, setCoffees] = useState(loadedCoffees);

  return (
    <div >
      <Header></Header>
      <div className='m-20'>
        <h1 className='text-6xl text-center text-purple-600 my-10'>Hot hot cold coffee {coffees.length}</h1>
        <div className='grid md:grid-cols-2 gap-6'>
          {
            coffees.map(coffee => <CoffeeCard
              coffee={coffee}
              coffees={coffees}
              setCoffees={setCoffees}
            ></CoffeeCard>)
          }
        </div>
      </div>
    </div>
  )
}

export default App
