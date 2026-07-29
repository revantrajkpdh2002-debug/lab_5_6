import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [searchText, setSearchText] = useState('pizza')
  const [query, setQuery] = useState('pizza')
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [order, setOrder] = useState({ name: '', meal: '', note: '' })
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchMeals = async () => {
      setLoading(true)
      try {
        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`,
        )
        setMeals(response.data.meals?.slice(0, 4) || [])
      } catch (error) {
        console.error('Failed to load meals', error)
        setMeals([])
      } finally {
        setLoading(false)
      }
    }

    fetchMeals()
  }, [searchText])

  const handleSearch = (event) => {
    event.preventDefault()
    setSearchText(query.trim() || 'pizza')
  }

  const handleOrderSubmit = (event) => {
    event.preventDefault()
    setMessage(`Thank you ${order.name || 'friend'}! Your ${order.meal || 'meal'} order is on the way.`)
  }

  return (
    <div className="min-h-screen bg-orange-50 p-4 text-slate-800">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold"> Restaurant Order</h1>
        <p className="mt-1 text-sm text-slate-600">Search food, pick a dish, and place an order.</p>

        <form onSubmit={handleSearch} className="mt-4 flex gap-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search food"
            className="flex-1 rounded-xl border border-orange-200 px-3 py-2"
          />
          <button type="submit" className="rounded-xl bg-orange-500 px-3 py-2 text-white">
            Go
          </button>
        </form>

        {loading ? (
          <p className="mt-4 text-sm text-slate-500">Loading...</p>
        ) : (
          <div className="mt-4 space-y-2">
            {meals.length > 0 ? (
              meals.map((meal) => (
                <div key={meal.idMeal} className="rounded-xl border border-orange-100 p-3">
                  <img src={meal.strMealThumb} alt={meal.strMeal} className="h-48 w-full rounded-lg object-cover" />
                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{meal.strMeal}</p>
                      <p className="text-sm text-slate-500">{meal.strArea}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOrder((current) => ({ ...current, meal: meal.strMeal }))}
                      className="rounded-lg border border-orange-300 px-2 py-1 text-sm"
                    >
                      Pick
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">No food found.</p>
            )}
          </div>
        )}

        <form onSubmit={handleOrderSubmit} className="mt-5 space-y-2">
          <input
            required
            value={order.name}
            onChange={(event) => setOrder((current) => ({ ...current, name: event.target.value }))}
            placeholder="Your name"
            className="w-full rounded-xl border border-orange-200 px-3 py-2"
          />
          <input
            required
            value={order.meal}
            onChange={(event) => setOrder((current) => ({ ...current, meal: event.target.value }))}
            placeholder="Meal name"
            className="w-full rounded-xl border border-orange-200 px-3 py-2"
          />
          <textarea
            value={order.note}
            onChange={(event) => setOrder((current) => ({ ...current, note: event.target.value }))}
            placeholder="Note"
            rows="2"
            className="w-full rounded-xl border border-orange-200 px-3 py-2"
          />
          <button type="submit" className="w-full rounded-xl bg-orange-500 px-3 py-2 font-semibold text-white">
            Order Now
          </button>
        </form>

        {message ? <p className="mt-3 rounded-lg bg-orange-100 p-2 text-sm">{message}</p> : null}
      </div>
    </div>
  )
}

export default App
