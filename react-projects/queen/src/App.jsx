import './App.css'
import Card from './componnets/card.jsx'

const App = () => {
  // Set this to true to render only the Card component.
  //const showCard = false
const showCard=true;
  return (
    <div>
      {/* Conditional rendering: the Card is shown or hidden without reloading the page. */}
      {/*{showCard && <Card />}*/}
      {
        showCard && <Card />
      }
     < Card />
    </div>
  )
}

export default App
//React uses a Virtual DOM to compare changes and update only the affected elements on the real page. It does not reload the browser page, so navigation feels faster and user input is preserved.