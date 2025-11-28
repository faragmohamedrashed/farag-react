import React, { useContext, useState } from 'react';
import AllComponenets from '../components/AllComponenets';
import { apiValue } from "../Data/AllData";

function AllProducts() {
  const data = useContext(apiValue);
  const [search,setSearch] = useState(0);
  const getsearch = (event)=>{
    setSearch(event.target.Value)

  }
  return (
    <div>
      <AllComponenets />
      <div className='section properties'>
        <div className='container'>
          <div className='row properties-box'>
            <div className='col-md-12 m-auto'>
              <input className='from-control mb-4' placeholder='search' onChange={getsearch}></input>
            </div>
            {data.map((item) => {
                  return search==0(
                <div className="col-lg-4 col-md-6 align-self-center mb-30 properties-items col-md-6 adv">
                  <div className="item">
                    <a href="property-details.html">
                      <img src={item.images[0]} alt="" />
                    </a>
                    <span className="category">{item.category}</span>
                    <h6>${item.price}</h6>
                    <h4>
                      <a href="property-details.html">
                        {item.title}</a>
                    </h4>
                    <ul>
                      <li>
                        ID: <span>{item.id}</span>
                      </li>
                      <li>
                        rating: <span>{item.rating}</span>
                      </li>
                      <li>
                        discountpercentage: <span>{item.discountpercentage}</span>
                      </li>
                      <li>
                        stock: <span>{item.stock}</span>
                      </li>
                      <li>
                        wight: <span>{item.wight}</span>
                      </li>
                      <li>
                        Parking: <span>6 spots</span>
                      </li>
                    </ul>
                    <div className="main-button">
                      <link to={'/singleproduct/${item.id}'}>details</link>
                    </div>
                  </div>
                </div>

              ) 

            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AllProducts;
