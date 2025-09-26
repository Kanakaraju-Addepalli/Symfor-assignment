import './index.css'


const Categories = () => {
    return(
        <div>
        <div className="categories-container">
            <h1 className='categories-heading'>Categories</h1>
            <div>
            <button className='view-all-button'>View All Categories</button>
            </div>
        </div>

        <div className='card-continer' >
            <ul className='items-container'>
                <li>Breakfast</li>
                <li>Vegan</li>
                <li>Meat</li>
                <li>Dessart</li>
                <li>Lunch</li>
                <li>Chocolate</li>
            </ul>
        </div>
        </div>
    )
}

export default Categories