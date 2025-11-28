import { useState } from 'react'
import './FeedbackForm.css'

export default function FeedbackForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    rating: '5',
    comments: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      alert('Please provide your name and email.')
      return
    }

    console.log('Student feedback submitted:', form)
    alert('Thanks for your feedback — submitted!')

    setForm({ name: '', email: '', rating: '5', comments: '' })
  }

  return (
    <section className="feedback-wrap">
      <h2>Student Feedback</h2>
      <form className="feedback-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="label">Name</span>
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span className="label">Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        {/* Course / Class field removed as requested */}

        <label className="field">
          <span className="label">Rating</span>
          <select name="rating" value={form.rating} onChange={handleChange}>
            <option value="5">5 — Excellent</option>
            <option value="4">4 — Good</option>
            <option value="3">3 — Okay</option>
            <option value="2">2 — Poor</option>
            <option value="1">1 — Very poor</option>
          </select>
        </label>

        <label className="field">
          <span className="label">Comments</span>
          <textarea
            name="comments"
            rows="4"
            value={form.comments}
            onChange={handleChange}
            placeholder="Share what went well and what could improve"
          />
        </label>

        <div className="actions">
          <button type="submit">Submit Feedback</button>
        </div>
      </form>
    </section>
  )
}
