import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import NewsItem from './NewsItem';

export default function Home(props) {
  let [articles, setArticals] = useState([])
  let [totalResults, setTotalResults] = useState(0)
  
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "all" // default to "all"


  useEffect(() => {
    async function getAPIData() {
      let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&language=hi&sortBy=publishedAt&apiKey=de96c360e5a24c12b31e8a419401c690`)
      
      let data = await response.json()
      setArticals(data.articles)
      setTotalResults(data.totalResults)
    }
    getAPIData()
  }, [q])

  return (
    <div className='container-fluid'>
      <h5 className='background text-center p-2 mt-3 '>{q} Aticles</h5>
      <div className="row">
        {
          articles.map((item, index) => {
            return <NewsItem 
            key={index} 
            source={item.source.name??"N/A"}
            title={item.title}
            description={item.description}
            url={item.url}
            pic={item.urlToImage}
            date={item.publishedAt}
          />
          })
        }
      </div>
    </div>
  )
}
