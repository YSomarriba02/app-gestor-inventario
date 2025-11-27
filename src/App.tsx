import { BrowserRouter } from "react-router-dom"
import AppRouter from "./Router/AppRouter"
function App() {

  return (
    <BrowserRouter>
      <main className='w-full h-dvh p-10'>
        <AppRouter />
      </main>
    </BrowserRouter>
  )
}

export default App
