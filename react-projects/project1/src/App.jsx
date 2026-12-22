import Card from './Components/jobcard.jsx'
import './App.css'

const App=()=>
{
  return(
  <div className="parent">
    <Card img='https://tse1.mm.bing.net/th/id/OIP.dLl9UyA6y1GTydI-npnoygHaHv?r=0&pid=Api&h=220&P=0' compname='Amazon' role='Senior UI/UX Designer' price='$120/hr'/>
    <Card img='https://tse3.mm.bing.net/th/id/OIP.Kg2FF2wpIK_HLyo8Q56ycAHaFj?r=0&pid=Api&h=220&P=0'compname='Google' role='Graphic Desginer' price='$15-220k'/>
    <Card img='https://tse3.mm.bing.net/th/id/OIP.rzUAYYNzFIte5XQVcbOQJgHaHa?r=0&pid=Api&h=220&P=0'compname='Dribble' role='Senior Motion Designer' price='$85/hr'/>
    <Card img='https://tse2.mm.bing.net/th/id/OIP.j_NBcDMrzhsqR52aiVWpwAHaHa?r=0&pid=Api&h=220&P=0'compname='Figma' role='UX Designer' price='$200-250/hr'/>
    <Card img='https://tse1.mm.bing.net/th/id/OIP.3Hp8iRmblKVcbBgTSDXfRAHaE8?r=0&pid=Api&h=220&P=0'compname='Aribnb' role='Juinor UI/UX Designer ' price='$100/hr'/>
   <Card img='https://tse2.mm.bing.net/th/id/OIP.D-0cHg9SG3-3AMJJHrExOgHaEK?r=0&pid=Api&h=220&P=0'compname='Apple' role='Graphic Designer' price='$85-120k/hr'/>
  </div>
  )
}
export default App;
