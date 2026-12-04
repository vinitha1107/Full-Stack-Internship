
import { useState } from 'react'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [result, setResult] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!name || !email || !message) {
      setResult('Please fill all the fields!')
    } else {
      setResult('Thank you, ' + name + '! Your message has been submitted.')
      setName('')
      setEmail('')
      setMessage('')
    }
  }

  return (
    <div className="contact-section">
      <h2>Contact Me</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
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
    </div>
  )
}

export default Contact
