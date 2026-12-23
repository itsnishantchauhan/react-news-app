import Wrapper from './Wrapper'
import { useRef } from 'react'
import { useNewsContext } from '../context/NewsContext';

const Navbar = ({ className }) => {

    const { fetchNews, setNews } = useNewsContext();
    const timer = useRef(null);

    const searchNews = (e) => {
        const searchValue = e.target.value.trim();

        clearTimeout(timer.current);

        if (!searchValue) return;

        timer.current = setTimeout(async () => {
            const data = await fetchNews({ q: searchValue });
            setNews(data.articles);
        }, 500);
    };

    return (
        <div className={`${className}`}>
            <Wrapper>
                <div className="navbar bg-orange-500 shadow-sm">
                    <div className="flex-1">
                        <a className="btn btn-ghost text-xl">Daily News</a>
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Search"
                            className="input w-24 md:w-auto"
                            onChange={searchNews} />
                        <div className="dropdown dropdown-end">
                        </div>
                    </div>
                    <button className="btn btn-ghost btn-circle">
                        <div className="indicator">
                            <svg aria-label="Notifications" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> </svg>
                            <span className="badge badge-xs badge-primary indicator-item"></span>
                        </div>
                    </button>
                </div>
            </Wrapper>
        </div>
    )
}

export default Navbar
