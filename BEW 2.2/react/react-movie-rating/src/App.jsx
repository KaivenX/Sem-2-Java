import { useRef, useState } from 'react'
import './App.css'

const starterMovies = [
  {
    id: 1,
    title: 'How To Train Your Dragon',
    watched: false,
    rating: 4,
    reviews: [],
    createdAt: 1,
  },
]

function StarRating({ value, onChange, interactive = false }) {
  return (
    <div className={`stars ${interactive ? 'interactive' : ''}`} aria-label={`Rating: ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          type="button"
          className={star <= value ? 'star filled' : 'star'}
          onClick={() => interactive && onChange(star)}
          disabled={!interactive}
          aria-label={`${star} star${star === 1 ? '' : 's'}`}
          key={star}
        >
          ★
        </button>
      ))}
    </div>
  )
}

function App() {
  const [movies, setMovies] = useState(starterMovies)
  const [sort, setSort] = useState('created')
  const [watchedFilter, setWatchedFilter] = useState('all')
  const [minimumRating, setMinimumRating] = useState(0)
  const [title, setTitle] = useState('')
  const [initialRating, setInitialRating] = useState(0)
  const [expandedId, setExpandedId] = useState(null)
  const fileInputRef = useRef(null)

  const addMovie = () => {
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    setMovies((current) => [
      {
        id: Date.now(),
        title: trimmedTitle,
        watched: false,
        rating: initialRating,
        reviews: [],
        createdAt: Date.now(),
      },
      ...current,
    ])
    setTitle('')
    setInitialRating(0)
  }

  const visibleMovies = movies
    .filter((movie) => {
      if (watchedFilter === 'watched') return movie.watched
      if (watchedFilter === 'unwatched') return !movie.watched
      return true
    })
    .filter((movie) => movie.rating >= minimumRating)
    .sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title)
      if (sort === 'rating') return b.rating - a.rating
      return b.createdAt - a.createdAt
    })

  const toggleWatched = (id) => {
    setMovies((current) =>
      current.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    )
  }

  const updateRating = (id, rating) => {
    setMovies((current) =>
      current.map((movie) => (movie.id === id ? { ...movie, rating } : movie)),
    )
  }

  const exportMovies = () => {
    const blob = new Blob([JSON.stringify(movies, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'movie-watchlist.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  const importMovies = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result)
        if (Array.isArray(imported)) setMovies(imported)
      } catch {
        alert('Please choose a valid movie JSON file.')
      }
    }
    reader.readAsText(file)
    event.target.value = ''
  }

  return (
    <main className="watchlist">
      <h1>Movie Watchlist</h1>

      <section className="controls panel">
        <h2>Controls</h2>
        <div className="controls-grid">
          <label className="sort-control">
            <span>Sort</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="created">Created (newest first)</option>
              <option value="title">Title (A-Z)</option>
              <option value="rating">Rating (highest first)</option>
            </select>
          </label>

          <fieldset className="watched-control">
            <legend>Watched</legend>
            {['all', 'watched', 'unwatched'].map((option) => (
              <label key={option}>
                <input
                  type="radio"
                  name="watched"
                  value={option}
                  checked={watchedFilter === option}
                  onChange={() => setWatchedFilter(option)}
                />
                <span>{option[0].toUpperCase() + option.slice(1)}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <label className="rating-filter">
          <span>Minimum Rating: {minimumRating === 0 ? 'All' : `${minimumRating} stars`}</span>
          <input
            type="range"
            min="0"
            max="5"
            step="1"
            value={minimumRating}
            onChange={(event) => setMinimumRating(Number(event.target.value))}
          />
        </label>

        <div className="file-actions">
          <button type="button" className="outline-button" onClick={exportMovies}>
            <span aria-hidden="true">↓</span> EXPORT JSON
          </button>
          <button
            type="button"
            className="outline-button"
            onClick={() => fileInputRef.current?.click()}
          >
            <span aria-hidden="true">↑</span> IMPORT JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={importMovies}
            hidden
          />
        </div>
      </section>

      <section className="add-movie panel">
        <h2>Add Movie</h2>
        <div className="add-row">
          <label className="title-field">
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && addMovie()}
              placeholder="Title *"
            />
          </label>
          <div className="initial-rating">
            <span>Initial Rating (optional)</span>
            <StarRating value={initialRating} onChange={setInitialRating} interactive />
          </div>
          <button type="button" className="add-button" onClick={addMovie}>ADD</button>
        </div>
      </section>

      <section className="movies">
        <h2>Movies</h2>
        {visibleMovies.length === 0 ? (
          <p className="empty-state">No movies match these filters.</p>
        ) : (
          visibleMovies.map((movie) => (
            <article className="movie-row" key={movie.id}>
              <div className="movie-main">
                <label className="movie-check">
                  <input
                    type="checkbox"
                    checked={movie.watched}
                    onChange={() => toggleWatched(movie.id)}
                    aria-label={`Mark ${movie.title} as watched`}
                  />
                  <span>{movie.title}</span>
                </label>
                <div className="movie-actions">
                  <StarRating
                    value={movie.rating}
                    onChange={(rating) => updateRating(movie.id, rating)}
                    interactive
                  />
                  <button
                    type="button"
                    className="review-button"
                    aria-expanded={expandedId === movie.id}
                    onClick={() => setExpandedId(expandedId === movie.id ? null : movie.id)}
                  >
                    <span>{expandedId === movie.id ? '⌃' : '⌄'}</span> ADD REVIEW
                  </button>
                </div>
              </div>
              {movie.createdAt && <p className="updated">Updated: just now</p>}
              {expandedId === movie.id && (
                <div className="review-area">
                  <textarea placeholder="Write a review..." />
                  <button type="button" className="outline-button">SAVE REVIEW</button>
                </div>
              )}
            </article>
          ))
        )}
      </section>
    </main>
  )
}

export default App