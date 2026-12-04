
function Form() {

  function handleSubmit(event) {
    event.preventDefault();

    const name = event.target.name.value;
    const email = event.target.email.value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (name.trim() === "" || email.trim() === "") {
  alert("Please fill all the fields!");
} 
else if (!emailPattern.test(email)) {
  alert("Please enter a valid email address!");
} 
else {
  alert("Form submitted successfully!");
}
  }

  return (
    <div className="card">
      <h2>Contact Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Form;
