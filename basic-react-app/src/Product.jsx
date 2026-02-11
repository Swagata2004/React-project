import "./Product.css";
import Price from "./price";
function Product({title,idx}){
    let oldPrices=["12000","11000","699","299"];
    let newPrices=["7999","6000","400","299"];
    let description=["10000 DPI","intutive surface","designed for ipad pro","wireless"]
    return(
        <div className="Product" >
            <h4>{title}</h4>
            <p>Product</p>
            <p>{description[idx]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    );
}
export default Product;