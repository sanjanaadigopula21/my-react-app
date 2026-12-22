import './App.css'

function App() {
  function sayHello() {
    alert('Hello! Welcome to my webpage!')
  }

  return (
    <div className="container">
      <h1>Hello, World!</h1>

      <button onClick={sayHello}>
        click me to say hello !
      </button>
    </div>
  )
}

export default App