
import './App.css'
import { useState } from 'react'
import Card from './components/Card'
import Button from './components/Button'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <header>
        <h1>My React Website</h1>
        <p>Welcome to my Assignment 2 Project!</p>
      </header>

      <main>
        <h2>My First Card</h2>

        <Card
          title="Learning React"
          description="This is my first React Props example."
        />

        <h2>Button Click Count: {count}</h2>

        <Button
          text="Click Me"
          onClick={() => setCount(count + 1)}
        />

        <h2>Contact Form</h2>

        <form onSubmit={(e) => {
          e.preventDefault()
          alert('Form submitted successfully!')
        }}>
          <input type="text" placeholder="Enter your name" required />
          <input type="email" placeholder="Enter your email" required />
          <textarea placeholder="Enter your message" required />
          <button type="submit">Submit</button>
        </form>
      </main>

      <Footer />
    </div>
  )
}

export default App
