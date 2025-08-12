import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8000' });

export const createNote = (content) => API.post('/notes', { content });
export const searchNotes = (query) => API.get('/search', { params: { query } });
export const getMergedSummaries = () => API.get('/merged');
```

**src/App.js**
```javascript
import React, { useState, useEffect } from 'react';
import { createNote, searchNotes, getMergedSummaries } from './api';

export default function App() {
  const [note, setNote] = useState('');
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [summaries, setSummaries] = useState([]);

  useEffect(() => {
    getMergedSummaries().then(res => setSummaries(res.data));
  }, []);

  const handleAddNote = async () => {
    await createNote(note);
    setNote('');
    const updated = await getMergedSummaries();
    setSummaries(updated.data);
  };

  const handleSearch = async () => {
    const res = await searchNotes(query);
    setSearchResults(res.data);
  };

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h1>Notes CI</h1>

      <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Write a note..." />
      <button onClick={handleAddNote}>Add Note</button>

      <h2>Search</h2>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search query" />
      <button onClick={handleSearch}>Search</button>

      <h3>Search Results</h3>
      <ul>
        {searchResults.map(n => (
          <li key={n.id}>{n.content}</li>
        ))}
      </ul>

      <h3>Merged Summaries</h3>
      <ul>
        {summaries.map(s => (
          <li key={s.id}>{s.summary}</li>
        ))}
      </ul>
    </div>
  );
}