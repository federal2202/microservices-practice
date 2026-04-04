import { auth } from "@clerk/nextjs/server";


export default async function Test(){
    const {getToken} = await auth();
    const token = await getToken();

    console.log("Token:", token);
    const resOrder = await fetch("http://localhost:8001/test", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const dataOrder = await resOrder.json();
    console.log(dataOrder);



    const resProduct = await fetch("http://localhost:8000/test", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const dataProduct = await resProduct.json();
    console.log(dataProduct);


    const resPayment = await fetch("http://localhost:8002/test", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const dataPayment = await resPayment.json();
    console.log(dataPayment);
    return (
        <div className='p-4'>
            {JSON.stringify(dataOrder)}
            <br />
            {JSON.stringify(dataProduct)}
            <br />
            {JSON.stringify(dataPayment)}
        </div>
    )
}