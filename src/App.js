import { useEffect,useState } from 'react';
import Posts from './components/Posts';

function App() {
  const [posts,setPosts]=useState([])
  useEffect(()=>{getPosts()},[])
    const getPosts=async ()=>{
       const res= await fetch(`https://jsonplaceholder.typicode.com/posts`)
       const data=await res.json()
       if(data)
       {
        setPosts(data)
        
        
       }
    }
  return (
    <div>
      {posts.map((post)=><Posts title={post.title} body={post.body}></Posts>)}
    </div>

  );
}

export default App;
