import { BrowserRouter as Router, Route, Routes, NavLink } from "react-router"
import Counter from "./pages/Counter"
import CountDown from "./pages/CountDown"
import ShoppingCart from "./pages/ShoppingCart"

const styles = {
  link: {
    backgroundColor: "#fef3c6",
    padding: "6px"
  },
  list: {
    padding: "10px"
  }
}

const links = [
  { path: "counter", title: "Counter" },
  { path: "count-down", title: "CountDown" },
  { path: "shopping-cart", title: "ShoppingCart" }
]

function Home() {
  return (
    <>
      <ul>
        {links.map((item, index) => {
          return (
            <li key={index} style={styles.list}>
              <NavLink to={item.path} style={styles.link}>{item.title}</NavLink>
            </li>
          )
        })}
      </ul>
    </>
  )
}

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route index element={<Home />} />
          <Route path="counter" element={<Counter />} />
          <Route path="count-down" element={<CountDown />} />
          <Route path="shopping-cart" element={<ShoppingCart />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
