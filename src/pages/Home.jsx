import { useEffect, useState } from "react";
import Httpclient from "../service/Httpclient";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();
    const [stocks, setStocks] = useState([]);
    const [basketCout, setbasketCout] = useState(2);
    useEffect(() => {
        getProductAll();
        getCountBasket();
    }, []);
    async function getProductAll() {
        await Httpclient.get('').then((response) => {
            console.log(response.data);
            setStocks(response.data);
        }).catch((error) => {
            console.error('There was an error!', error);
        });
    }
    function goToBasket() {
        navigate('/Basket');
    }
    async function addToBasket(id) {
        await Httpclient.get(`GetProducttById/${id}`).then(async (response) => {
            console.log(response.data);
            if (response.data.quantity <= 0) {
                alert('สินค้าหมด');
                return;
            }
            const data = {
                productId: response.data.productId,
                productNumber: response.data.productNumber,
                productName: response.data.productName,
                price: response.data.price,
                quantity: (response.data.quantity - 1),
                category: response.data.category,
                productRelate: response.data.productId
            }
            Httpclient.get(`GetBasketByProductRelate/${data.productId}`).then(async (res) => {
                console.log(res.data.length);
                if (res.data.length !== 0) {
                    const backetResult = res.data[0];
                    const backetData = {
                        productId: backetResult.productId,
                        productNumber: backetResult.productNumber,
                        productName: backetResult.productName,
                        price: backetResult.price,
                        quantity: (backetResult.quantity + 1),
                        category: backetResult.category
                    }
                    await Httpclient.put('PutBasket', backetData).then((response) => {
                        console.log(response.data);
                    }).catch((error) => {
                        console.error('There was an error!', error);
                    });
                    await Httpclient.put('', data).then((response) => {
                        console.log(response.data);
                    }).catch((error) => {
                        console.error('There was an error!', error);
                    });
                } else {
                    await Httpclient.put('', data).then((response) => {
                        console.log(response.data);
                    }).catch((error) => {
                        console.error('There was an error!', error);
                    });
                    data.quantity = 1;
                    await Httpclient.post('PostBasket', data).then((response) => {
                        console.log(response.data);
                    }).catch((error) => {
                        console.error('There was an error!', error);
                    })
                }
            }).catch((error) => {
                console.error('There was an error!', error);
            }).finally(() => {
                alert('ซื้อสำเร็จ');
                getProductAll();
                getCountBasket();
            });

        }).catch((error) => {
            alert('ซื้อไม่สำเร็จ');
            console.error('There was an error!', error);
        });
    }
    async function getCountBasket() {
        await Httpclient.get('GetBasketAll').then((response) => {
            console.log(response.data);
            setbasketCout(response.data.length);
        }).catch((error) => {
            console.error('There was an error!', error);
        });
    }
    return (
        <div className="container py-5">
            <h1 className="mb-4">Shopping</h1>
            <div className="row">
                <div className="col-2">
                    <p>ตะกร้าสินค้า {basketCout} รายการ</p>
                </div>
                <div className="col-1">
                    <button className="btn btn-primary btn-sm" onClick={goToBasket}>ตะกร้า</button>
                </div>
            </div>
            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>รหัสสินค้า</th>
                            <th>ชื่อสินค้า</th>
                            <th>ราคา</th>
                            <th>คงเหลือ</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {stocks.map((stock) => (
                            <tr key={stock.productId}>
                                <td>{stock.productNumber}</td>
                                <td>{stock.productName}</td>
                                <td>฿{stock.price}</td>
                                <td>{stock.quantity}</td>
                                <td>
                                    <button className="btn btn-primary btn-sm" onClick={() => addToBasket(stock.productId)}>ซื้อ</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Home;
