
import './App.css'
import Card from './Components/Card.jsx'
const App=()=>
{
  return (
    
    <div className="parnet">
      < Card  username='Sparrow' age={15} img='https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTYr_n_4f9vIyACxYWP6S_IxorEQAylvt7cO7aaXdlbUHNjLGg74ijb_wo-JUSzHXjkX19ANNXDW_naxLg' desc='Small, social seed-eating songbird with streaked brown-and-gray plumage, often seen around neighborhoods and parks.'/>
      <Card username='Crane' age={37} img='https://images.unsplash.com/photo-1789353287713-05b85ac6a3c3?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' desc='Tall, long-legged wading bird known for graceful flight and elaborate courtship dances (while your current photo shows a spoonbill with a flat, spoon-shaped bill).'/>
    </div>
  )
}
export default App;
//<card/>
/*where card has teh differnt name so we use teh same function with difernt value cthe we sue the pops known as properties*/