import { useEffect } from 'react'
import Wrapper from '../components/Wrapper'
import { useNewsContext } from '../context/NewsContext'
import Loader from '../components/Loader'

const News = ({ className }) => {

    const { news, setNews, fetchNews, loader } = useNewsContext()

    useEffect(() => {
        (async () => {
            const data = await fetchNews()
            setNews(data.articles)
        })()
    }, [])

    if (loader) return <Loader />

    return (
        <Wrapper>
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`} >
                {news.map((newsDetails, index) => {
                    return <Card details={newsDetails} key={index} />
                })}
            </div>
        </Wrapper>
    )
}


const Card = ({ details }) => {
    return (
        <div>
            <div className="card bg-base-300 shadow-sm">
                <figure>
                    <img
                        className="aspect-video object-contain w-full"
                        src={details?.urlToImage || ""}
                        alt="Image unavailable"
                    />
                </figure>

                <div className="card-body">
                    <h2 className="card-title line-clamp-2">
                        {details?.title}
                    </h2>

                    <p className="line-clamp-3">
                        {details?.description}
                    </p>

                    <div className="card-actions justify-end">
                        <button
                            className="btn badge-outline"
                            onClick={() => window.open(details?.url, "_blank")}
                        >
                            Read More
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default News
