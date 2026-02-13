import { useEffect, useState } from "react";
import Httpclient from "../service/Httpclient";
import { useNavigate } from "react-router-dom";

function Basket() {
    const navigate = useNavigate();
    const [backets, setbackets] = useState([]);
    useEffect(() => {
        getProductAll();
    }, []);
    async function getProductAll() {
        await Httpclient.get('GetBasketAll').then((response) => {
            console.log(response.data);
            setbackets(response.data);
        }).catch((error) => {
            console.error('There was an error!', error);
        });
    }
    function goBack() {
        navigate(-1);
    }
    function addToBasket(id) {
        Httpclient.get(`GetBasketById/${id}`).then(async (res) => {
            const backetResult = res.data[0];
            const backetData = {
                productId: backetResult.productId,
                productNumber: backetResult.productNumber,
                productName: backetResult.productName,
                price: backetResult.price,
                quantity: (backetResult.quantity + 1),
                category: backetResult.category
            }
            await Httpclient.get(`GetProducttById/${backetResult.productRelate}`).then(async (response) => {
                const productData = {
                    productId: response.productRelate,
                    productNumber: response.productNumber,
                    productName: response.productName,
                    price: response.price,
                    quantity: (response.quantity - 1),
                    category: response.category
                }
                if (response.quantity <= 0) {
                    alert('สินค้าหมด');
                    return;
                }
                await Httpclient.put('', productData).then((response) => {
                    console.log(response.data);
                }).catch((error) => {
                    console.error('There was an error!', error);
                });
            }).catch((error) => {
                console.error('There was an error!', error);
            });
            await Httpclient.put('PutBasket', backetData).then((response) => {
                console.log(response.data);
            }).catch((error) => {
                console.error('There was an error!', error);
            });
        }).catch((error) => {
            console.error('There was an error!', error);
        }).finally(() => {
            getProductAll();
        });
    }
    async function deleteToBasket(id) {
        Httpclient.get(`GetBasketById/${id}`).then(async (res) => {
            const backetResult = res.data[0];
            const backetData = {
                productId: backetResult.productId,
                productNumber: backetResult.productNumber,
                productName: backetResult.productName,
                price: backetResult.price,
                quantity: (backetResult.quantity - 1),
                category: backetResult.category
            }
            if (backetResult.quantity <= 1) {
                await Httpclient.delete(`DeleteBasket/${id}`).then((response) => {
                    console.log(response.data);
                }).catch((error) => {
                    console.error('There was an error!', error);
                });
                return;
            }
            await Httpclient.put('PutBasket', backetData).then((response) => {
                console.log(response.data);
            }).catch((error) => {
                console.error('There was an error!', error);
            });

        }).catch((error) => {
            console.error('There was an error!', error);
        }).finally(() => {
            getProductAll();
        });
    }

    return (
        <div>
            <div className="container py-5">
                <h1 className="mb-4">ตะกร้า</h1>
                <button className="btn btn-primary btn-sm" onClick={goBack}>กลับ</button>
                <div className="table-responsive">
                    <table className="table table-striped table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>รหัสสินค้า</th>
                                <th>ชื่อสินค้า</th>
                                <th>ราคา</th>
                                <th>จำนวน</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {backets.map((backet) => (
                                <tr key={backet.productId}>
                                    <td>{backet.productNumber}</td>
                                    <td>{backet.productName}</td>
                                    <td>฿{backet.price}</td>
                                    <td>{backet.quantity}</td>
                                    <td>
                                        <button className="btn btn-primary btn-sm" onClick={() => addToBasket(backet.productId)}>เพิ่ม</button>
                                    </td>
                                    <td>
                                        <button className="btn btn-primary btn-sm" onClick={() => deleteToBasket(backet.productId)}>ลบ</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Basket;
