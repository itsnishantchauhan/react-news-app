
import Wrapper from './Wrapper'
import { useNewsContext } from '../context/NewsContext'

const Category = ({ className }) => {

    const categories = [
        "business",
        "entertainment",
        "general",
        "health",
        "science",
        "sports",
        "technology"
    ]

    const sectionMap = {
        business: "business",
        entertainment: "culture",
        general: "world",
        science: "science",
        sports: "sport",
        technology: "technology"
    }

    const { setNews, fetchNews } = useNewsContext()

    const handleClick = async (e) => {
        try {
            const cat = e.currentTarget.value

            const params = cat === "health"
                ? { q: "health" }
                : { section: sectionMap[cat] }

            const data = await fetchNews(params)
            setNews(data.articles)

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Wrapper>
            <div className={`w-full min-w-0 m-auto flex sm:justify-center flex-nowrap overflow-x-auto gap-5 hide-scrollbar ${className}`}>
                {categories.map((item) => (
                    <button
                        className="btn btn-primary shrink-0"
                        key={item}
                        onClick={handleClick}
                        value={item}
                    >
                        {item}
                    </button>
                ))}
            </div>
        </Wrapper>
    )
}

export default Category
