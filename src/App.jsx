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
    <div className="min-h-screen bg-orange-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-orange-100 bg-white/95 backdrop-blur-xl shadow-sm">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <p className="text-lg font-semibold text-orange-600">TastyBites</p>
            <p className="text-sm text-slate-500">Fast food discovery made delightful.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700">
            <a href="#home" className="hover:text-orange-500">Home</a>
            <a href="#about" className="hover:text-orange-500">About</a>
            <a href="#order" className="hover:text-orange-500">Ordering</a>
            <a href="#contact" className="hover:text-orange-500">Contact</a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <section id="home" className="overflow-hidden rounded-[32px] bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-lg">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">Welcome</span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Delicious meals, simple ordering, and a better online dining experience.</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">TastyBites is your go-to restaurant order page. Discover top dishes, browse fresh recommendations, and complete your meal order in seconds with a polished, friendly interface.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#order" className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600">Start ordering</a>
                <a href="#about" className="rounded-full border border-orange-200 bg-white px-6 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-50">Learn more</a>
              </div>
            </div>

            <div className="rounded-[28px] bg-orange-50 p-6">
              <p className="text-sm font-semibold text-orange-600">Top meal recommendations</p>
              <div className="mt-4 space-y-4">
                {loading ? (
                  <p className="text-sm text-slate-500">Loading menu...</p>
                ) : meals.length > 0 ? (
                  meals.map((meal) => (
                    <div key={meal.idMeal} className="rounded-3xl border border-orange-100 bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-4">
                        <img src={meal.strMealThumb} alt={meal.strMeal} className="h-16 w-16 rounded-3xl object-cover" />
                        <div>
                          <p className="font-semibold text-slate-900">{meal.strMeal}</p>
                          <p className="text-sm text-slate-500">{meal.strArea}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">No meals available yet. Try another search.</p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mt-8 rounded-[32px] bg-white p-8 shadow-sm">
          <div className="max-w-4xl">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-600">About</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">A modern ordering hub for food lovers.</h2>
            <p className="mt-4 text-slate-600">This website brings an appealing restaurant experience to your screen. Browse flavorful dishes, find the perfect meal with search, and order directly from an easy-to-use interface that feels warm, crisp, and professional.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-[28px] border border-orange-100 bg-orange-50 p-6">
                <p className="text-sm font-semibold text-orange-600">Fresh inspiration</p>
                <p className="mt-3 text-slate-600">See curated meals and discover new favorites using real menu data.</p>
              </div>
              <div className="rounded-[28px] border border-orange-100 bg-orange-50 p-6">
                <p className="text-sm font-semibold text-orange-600">Easy ordering</p>
                <p className="mt-3 text-slate-600">Place orders quickly with minimal typing and instant confirmation feedback.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="order" className="mt-8 rounded-[32px] bg-white p-8 shadow-sm">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-orange-600">Ordering</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900">Choose your meal and place your order.</h2>
              <p className="mt-4 text-slate-600">Search for meals, review top results, and place your order with a simple and polished ordering workflow.</p>

              <form onSubmit={handleSearch} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search food"
                  className="flex-1 rounded-3xl border border-orange-200 bg-orange-50 px-4 py-3 text-slate-800 outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-100"
                />
                <button type="submit" className="rounded-3xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">Search</button>
              </form>

              <div className="mt-6 space-y-4">
                {loading ? (
                  <p className="text-sm text-slate-500">Loading meals...</p>
                ) : meals.length > 0 ? (
                  meals.map((meal) => (
                    <div key={meal.idMeal} className="rounded-3xl border border-orange-100 p-4 shadow-sm transition hover:border-orange-200">
                      <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
                        <img src={meal.strMealThumb} alt={meal.strMeal} className="h-28 w-full rounded-3xl object-cover" />
                        <div className="flex flex-col justify-between">
                          <div>
                            <p className="text-lg font-semibold text-slate-900">{meal.strMeal}</p>
                            <p className="mt-1 text-sm text-slate-500">{meal.strArea} cuisine</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setOrder((current) => ({ ...current, meal: meal.strMeal }))}
                            className="w-fit rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
                          >
                            Pick this meal
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">No meals found right now. Try another search.</p>
                )}
              </div>
            </div>

            <div className="rounded-[28px] border border-orange-100 bg-orange-50 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-orange-600">Quick order</p>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">Place your order</h3>
              <p className="mt-3 text-slate-600">Fill in your details below to reserve your meal and get a friendly confirmation message.</p>
              <form onSubmit={handleOrderSubmit} className="mt-6 space-y-4">
                <input
                  required
                  value={order.name}
                  onChange={(event) => setOrder((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-3xl border border-orange-200 bg-white px-4 py-3 outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-100"
                />
                <input
                  required
                  value={order.meal}
                  onChange={(event) => setOrder((current) => ({ ...current, meal: event.target.value }))}
                  placeholder="Meal name"
                  className="w-full rounded-3xl border border-orange-200 bg-white px-4 py-3 outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-100"
                />
                <textarea
                  value={order.note}
                  onChange={(event) => setOrder((current) => ({ ...current, note: event.target.value }))}
                  placeholder="Note"
                  rows="3"
                  className="w-full rounded-3xl border border-orange-200 bg-white px-4 py-3 outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-100"
                />
                <button type="submit" className="w-full rounded-3xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">Order Now</button>
                {message ? <p className="rounded-3xl bg-white px-4 py-3 text-sm text-slate-700">{message}</p> : null}
              </form>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-8 rounded-[32px] bg-white p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-orange-600">Contact</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">Let us know how we can help.</h2>
          <p className="mt-4 text-slate-600">Questions about the menu or your order? Reach out with a quick message or use the contact details below.</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-[28px] border border-orange-100 bg-orange-50 p-6">
              <p className="text-sm font-semibold text-slate-900">Customer support</p>
              <p className="mt-3 text-slate-600">Email: hello@tastybites.example</p>
              <p className="mt-2 text-slate-600">Phone: +1 (555) 123-4567</p>
              <p className="mt-4 text-slate-600">We aim to respond within one business day.</p>
            </div>
            <form onSubmit={(event) => event.preventDefault()} className="space-y-4 rounded-[28px] border border-orange-100 bg-orange-50 p-6">
              <input
                placeholder="Your email"
                className="w-full rounded-3xl border border-orange-200 bg-white px-4 py-3 outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-100"
              />
              <textarea
                placeholder="Your message"
                rows="4"
                className="w-full rounded-3xl border border-orange-200 bg-white px-4 py-3 outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-100"
              />
              <button type="submit" className="w-full rounded-3xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">Send message</button>
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
