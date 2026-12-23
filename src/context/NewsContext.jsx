import { createContext, useContext, useState } from "react";
import api from "../config/axios"

const NewsContext = createContext()

const NewsContextProvider = ({ children }) => {

    const [news, setNews] = useState([]);
    const [loader, setLoader] = useState(false);


    const fetchNews = async (params = { q: "india" }) => {
        setLoader(true);

        try {
            const response = await api.get("/guardian", { params });

            const articles = response.data.results.map((item) => ({
                title: item.webTitle,
                description: item.fields?.trailText || "No description available",
                urlToImage: item.fields?.thumbnail || "",
                url: item.webUrl
            }));

            return { articles };

        } catch (error) {
            console.log("News fetching error:", error);
            return { articles: [] };

        } finally {
            setLoader(false);
        }
    };

    const value = {
        news,
        setNews,
        fetchNews,
        loader,
        setLoader
    }

    return (
        <NewsContext.Provider value={value}>
            {children}
        </NewsContext.Provider>
    )
}

const useNewsContext = () => {
    return useContext(NewsContext)
}

export { NewsContextProvider, useNewsContext }