import './App.css'
import Tabs from "./components/Tabs/Tabs";

const tabs = [
 { 
  label: "Tab 1",
  content: "Tab 1 content" 
},
{ 
  label: "Tab 2",
  content: "Tab 2 content" 
},
{ 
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
