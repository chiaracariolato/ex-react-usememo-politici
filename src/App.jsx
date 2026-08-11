import { useState, useEffect, memo } from 'react'
import './App.css'

function App() {

  const [politici, setPolitici] = useState([]);
  const [search, setSearch] = useState("");

  const loadPolitici = async () => {
    const res = await fetch('http://localhost:3333/politicians')
    const data = await res.json();
    setPolitici(data);
  }

  useEffect(() => {
    loadPolitici()
  }, [])

  const politiciFiltrato = politici.filter((politico) => {
    return (
      politico.name.toLowerCase().includes(search.toLowerCase()) ||
      politico.biography.toLowerCase().includes(search.toLowerCase())
    );
  });

  const Card = memo(({ politico }) => {
    console.log(politico.name)

    return (
      <div className="card mx-2 py-2" style={{ width: "18rem" }}>
        <img class="card-img-top" src={politico.image} alt={politico.name} />
        <div className="card-body">
          <h5 className="card-title">{politico.name}</h5>
          <p className="card-text">{politico.biography}</p>
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">{politico.position}</li>
        </ul>
      </div>
    )
  })


  return (
    <>
      <h1>Politici</h1>

      <div className="mb-3 row">
        <div className="col-6">
          <input type="text"
            className="form-control"
            placeholder="Cerca politico"
            value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <h2>Card politici</h2>
      <div className="card-list container m-3">
        <div className="row justify-content-center g-3">
          {politiciFiltrato.map((politico) => (
            <Card
              key={politico.id}
              politico={politico}
            />
          ))}
        </div>
      </div>

    </>
  )
}

export default App
