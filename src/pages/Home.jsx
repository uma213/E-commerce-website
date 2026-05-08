import Header from "../components/Header/Header";
import Logo from "../components/Header/Logo";
import Searchbar from "../components/Header/Searchbar";
import Nav from"../components/Header/Nav";
import ProductList from "../components/ProductList";



function Home() {
  return (
    <div>
        {/* <Header/> */}
        <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="topsell.jpg" className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item">
      <img src="onlinemarket.jpg" className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item">
      <img src="trendingproducts.webp" className="d-block w-100" alt="..." />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
        <h2> Trending products</h2> 
        {/* {products.map((product)=>(
            <Productcart key={product.id} product={product}/>
        ))} */}
      {/* <Header/> */}
      <ProductList/>
    </div>
  );
};       
export default Home;


