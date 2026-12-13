import React from 'react'
import Wrapper from './Wrapper'

const Category = ({className}) => {

    const categories = ["business", "entertainment", "general", "health", "science", "sports", "technology"]

    return (
        <Wrapper>
            <div className={`w-fit max-w-full m-auto flex overflow-x-auto gap-5 hide-scrollbar ${className}`}>
                {categories.map((item) => {
                    return (
                        <button className="btn btn-primary" key={item}>{item}</button>
                    )
                })}
            </div>
        </Wrapper>
    )
}

export default Category
