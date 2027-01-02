import React, { useEffect, useState } from "react";
// import { positions } from "../data/data";
import axios from "axios";
import { API } from "../config";
import { VerticalGraph } from "./VerticalGraph";
const Positions = () => {
  const [allPostions,setAllPositions] = useState([])
  useEffect(()=>{
    axios.get(`${API}/allPostions`, { withCredentials: true }).then((res)=>{
      setAllPositions(res.data)
    })
  },[]);

  const labels = allPostions.map((subArray)=> subArray['name']);
  const data ={
    labels,
    datasets:[
      {
        label: 'Quantity',
        data : allPostions.map((stock)=> stock.qty),
        backgroundColor : "rgba(255,99,132,0.5)"
      }
    ]

  };


  return (
    <>
      <h3 className="title">Positions ({allPostions.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>
          {allPostions.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0;
            const profclass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.product}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td className={profclass}>
                  {(curValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
              
            );
          })}
        </table>
      </div>
      <VerticalGraph data={data}/>
    </>
  );
};

export default Positions;
