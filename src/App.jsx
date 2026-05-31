
import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'

function App() {
  

  function handleClick(){
    alert("button clicked")
  }

  const handleClick2 = () => {
    alert("CLicked in arrow function")
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5
    alert(newNum)
  }
  return (
    <>
      

      <h1>React shikhi</h1>

      <Counter></Counter>

      <Batsman></Batsman>


      <button onClick={handleClick}>Click me</button>
      <button onClick={handleClick2}>Click me Arrow</button>

      <button onClick={() => handleAdd5(7)}>Click to add 5</button>
    </>
  )
}

export default App
