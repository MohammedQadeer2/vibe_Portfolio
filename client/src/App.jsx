// Top-level shell used only for routing and layout composition
import AppRouter from './router/AppRouter'

function App() {
  return <AppRouter /> // Delegates actual page rendering and transitions to the router
}

export default App // Imported by main.jsx as the root React component
