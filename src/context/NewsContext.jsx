import { createContext, useContext, useState } from "react";
import api from "../config/axios"

const NewsContext = createContext()

const NewsContextProvider = ({ children }) => {

    const [news, setNews] = useState([]);
    const [loader, setLoader] = useState(false);

    const fetchNews = async (url = "/everything?q=india") => {
        setLoader(true);

        try {
            const response = await api.get(`${url}&apiKey=${import.meta.env.VITE_API_KEY}`)
            return response.data

        } catch (error) {
            console.log(error)
        } finally {
            setLoader(false)
        }
    }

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