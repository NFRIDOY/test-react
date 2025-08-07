import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import useGetTodo from './hooks/useGetTodo'


function App() {
  const { todo, isError, isLoading } = useGetTodo('https://jsonplaceholder.typicode.com/todos')

  if (isError) {
    return <h1>Error</h1>
  }
  if (isLoading) {
    return <h1>Loading...</h1>
  }

  return (
    <>
      <h1>Hello World</h1>
      {
        todo?.map((todoOne) => <div key={todoOne.id}>
          <span>
            {todoOne?.title}
          </span>
        </div>)
      }
    </>
  )
}

export default App
