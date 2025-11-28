import React, { useContext } from 'react';
import { useParams } from 'react-router';
import AllComponenets from '../components/AllComponenets';
import { apiValue } from '../Data/AllData';

function AllSingleProduct() {
    const {id} = useParams();
    const data = useContext(apiValue);
    return (
        <div>
            <AllComponenets />
            <div className='section properties'>
                <div className='container'>
                    <div className='row properties-box'>

                        {data.map((item) => {
                            return item.id == id (
                                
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
                      <link to="/products">Back</link>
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

export default AllSingleProduct;
