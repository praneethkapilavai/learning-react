
function Product( props ) {
    return (
        // <div className="w-25 mx-auto shadow-lg p-3 my-2  fw-semibold bg-info">
        //     <p  className=" text-center fs-5">ID: {data.id}</p>
        //     <p className="fs-5  text-center ">Name: {data.name}</p>
        //     <p className="fs-5    text-center">Price: {data.price}</p>
        // </div>
            // <div className="w-50 mx-auto">
                <div className="text-white  text-center m-3  w-25 mx-auto fs-4 pxx">
                    <p className="m-2">{props.x.id}</p>
                    <p className="m-2">{props.x.name}</p>
                    <p>{props.x.price}</p>
                </div>
            // </div>
    );
} 

export default Product;