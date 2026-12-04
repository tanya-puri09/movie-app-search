import "./App.css"
import { useState } from "react";
const App=()=>{
  const [search,setSearch] =useState("");
  const [result,setResult]=useState(null);
  const [error,setError]=useState("");
  const [loading, setLoading] =useState(false);
 async function searchMovie(e)
  {
    e.preventDefault();
    let apikey="fc9d7d58";
    let url= `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;
    try{
      setLoading(true);
      const res=await fetch(url);
      if(!res.ok) throw new Error("movie Not Found")
        const data =await res.json();
      setResult(data);
    }
    catch(err){setError(err.message)}
    finally{
      setLoading(false);
    }
  }
  return (<>
  <div className="container">
  <h1>Movie search app</h1>
  <form onSubmit={searchMovie}>
    <input type="search" value={search}
    onChange={(e)=>setSearch(e.target.value)}
    />
    <button>Search</button>
  </form>
  {error && <span>{Error}</span>}
  {loading && <span>Loading...</span>}
  <div className="movie-List">
    {result && ( result.Error ? <h1>{result.Error}</h1>

      
    
   : result.Search.map((val)=>
    (<div className="movie">
    <img src={val.Poster} alt="image"/>
    <h2>{val.Title}</h2>
    
    </div>
    ))
    )}
  
 </div>
  </div>
  </>)
}
export default App;