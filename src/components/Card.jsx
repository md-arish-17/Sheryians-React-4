import React from 'react'
import "./Card.css"

const Card = () => {

    const data = [
        {image:"https://thumbs.dreamstime.com/b/falling-drop-rain-blue-earth-image-water-splash-crown-shape-water-splash-crown-shape-falling-drop-earth-140453719.jpg",
        heading:"Water Drop hi h",
        description:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi aut voluptates consectetur obcaecati possimus repudiandae accusantium in suscipit itaque maiores.",
        inStock:true},

        {image:"https://gratisography.com/wp-content/uploads/2024/10/gratisography-cool-cat-800x525.jpg",
        heading:"Cat Sunglasses",
        description:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi aut voluptates consectetur obcaecati possimus repudiandae accusantium in suscipit itaque maiores.",
        inStock:true},

        {image:"https://www-cdn.eumetsat.int/files/styles/16_9_large/s3/2023-04/mtg-i1.jpg?h=d1cb525d&itok=O-COkB2i",
        heading:"The Earth",
        description:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi aut voluptates consectetur obcaecati possimus repudiandae accusantium in suscipit itaque maiores.",
        inStock:false},
    ]

  return (
        <div>
            <div className="cardContainer">
                {data.map((val,index)=>(
                    <div key={index} className="card">
                    <img src={val.image} alt="" />
                    <h2>{val.heading}</h2>
                    <p>{val.description}</p>
                    <button className={val.inStock ? "in-stock" : "out-of-stock"}>
                        {val.inStock ? "In Stock" : "Out of Stock"}
                    </button>
                </div>
                ))}
            </div>
        </div>
    )
    
    
}

export default Card