import { useState } from 'react'
import Book from './Book'
import Footer from './Footer'
import './App.css'
import AddBookForm from './Form'
import Header from './Header'

function App() {

  return (
    <>

      <Header />
      <Book />
      <AddBookForm />
      <Footer />
    </>
  )
}

export default App
