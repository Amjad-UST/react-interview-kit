import './App.css'
import Tabs from "./components/Tabs/Tabs";

const tabs = [
 { 
  id: 1,
  label: "Tab 1",
  content: "Tab 1 content" 
},
{ 
  id: 2,
  label: "Tab 2",
  content: "Tab 2 content" 
},
{ 
  id: 3,
  label: "Tab 3",
  content: "Tab 3 content" 
},

]
function App() {

  return (
    <>
      <Tabs tabs={tabs}/>
    </>
  )
}

export default App
