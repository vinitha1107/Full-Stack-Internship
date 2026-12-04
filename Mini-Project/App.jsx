
import './App.css'
import { useState } from 'react'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [result, setResult] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    if (!name.trim() || !email.trim() || !message.trim()) {
      setResult('Please fill all the fields!')
    }
    else if (!emailPattern.test(email.trim())) {
      setResult('Please enter a valid email address!')
    }
    else {
      setResult(`Thank you, ${name}! Your message has been submitted.`)

      setName('')
      setEmail('')
      setMessage('')
    }
  }

  return (
    <div className="container">

      <header>
        <h1>My React Blog</h1>
        <p>Welcome to my first React Blog Website!</p>
      </header>

      <section className="blog-container">
        <h2>My First Blog</h2>
        <p>
          Welcome to my blog. I am learning React and web development.
        </p>
      </section>

      <section className="contact">
        <h2>Contact Me</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <textarea
            placeholder="Enter your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button type="submit">Submit</button>

        </form>

        <p>{result}</p>
      </section>

      <footer>
        <p>© 2026 My React Blog | Created by Vinitha</p>
      </footer>

    </div>
  )
}

export default App
