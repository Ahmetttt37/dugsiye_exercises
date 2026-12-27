import Lists from "./Lists"
function App() {
  const Users = [
    {id: 1, name: "Ahmed", email: "axmadali857@gmail.com"},
    {id: 2, name: "Ali", email: "ali857@gmail.com"},
  ];
  return (
    <>
     <div>
      <Lists Users={Users}/>
     </div>
    </>
  )
}

export default App
