import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PeopleList from './PeopleList'
// const Navbar = () => (
//   <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-6 py-5 bg-white/80 backdrop-blur-md border-b border-rose-100">
//     <div className="text-xl md:text-2xl font-serif tracking-[0.2em] text-rose-400">GLOW & CO.</div>
    
//     {/* Navigation Links */}
//     <ul className="hidden md:flex space-x-10 text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">
//       <li><a href="#home" className="hover:text-rose-400 transition">Home</a></li>
//       <li><a href="#about" className="hover:text-rose-400 transition">About</a></li>
//       <li><a href="#blog" className="hover:text-rose-400 transition">Blog</a></li>
//       <li><a href="#contact" className="hover:text-rose-400 transition">Contact</a></li>
//     </ul>

//     {/* SVG Shopping Bag Icon (No Install Required) */}
//     <div className="flex items-center space-x-5">
//       <button className="text-gray-600 hover:text-rose-400">
//         <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
//       </button>
//     </div>
//   </nav>
// );

function App() {
  const [count, setCount] = useState(0)

  return (
  <>
   <h1 className='text-4xl text-red-600 hover:bg-fuchsia-600 sm:text-center ml-50' >Hello world</h1>
   <PeopleList/>
   <div class="bg-[url(/img1.jpg)] bg-center bg-cover h-[500px] w-full md:h-screen "></div>
   <div className='flex justify-around flex-wrap'>
    <div className='box h-[450px] w-[250px] border-indigo-600 border-solid border-[10px]'></div>
    <div className='box h-[450px] w-[250px] border-indigo-600 border-solid border-[10px]'></div>
    <div className='box h-[450px] w-[250px] border-indigo-600 border-solid border-[10px]'></div>
   </div>
   <div className='p-5 b-gray-200 min-h-screen'>
    <div className='grid grid-cols-3 gap-4'>
     <div className='bg-blue-600 text-dark p-5 text-center'>Box 1</div>
     <div className='bg-blue-600 text-dark p-5 text-center'>Box 2</div>
     <div className='bg-blue-600 text-dark p-5 text-center'>Box 3</div>
     
    </div>
   </div>
   <div className='p-5 b-gray-600 min-h-screen'>
    <div className='grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
      <div className='bg-white p-4 rounded shadow'>
        <h2 className='text-lg font-bold'></h2>
        <p className='text-gray-600'></p>
      </div>
       <div className='bg-white p-4 rounded shadow'>
        <h2 className='text-lg font-bold'></h2>
        <p className='text-gray-600'></p>
      </div>
       <div className='bg-white p-4 rounded shadow'>
        <h2 className='text-lg font-bold'></h2>
        <p className='text-gray-600'></p>
      </div>
    </div>
    </div>
    <input type="text" placeholder='Name' className='border p-2 w-full rounded' />
    {["HTML","CSS","JS"].map((item)=>(
      <div key={item} className='bg-gray-300 p-3 text-center'>
        {item}
      </div>
    ))}
  </>
  )
}

export default App
