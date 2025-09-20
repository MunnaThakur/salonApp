import styles from './carousels.module.css';
const Carousels = ()=> {
  return (
    <>
      <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className={`carousel-item active ${styles['carouselDiv']}`}>
            <img src="/images/slider1.jpg" className={`d-block ${styles[`carouselImage`]}`} alt="..." />
          </div>
          <div className={`carousel-item ${styles['carouselDiv']}`}>
            <img src="/images/slider2.jpg" className={`d-block ${styles[`carouselImage`]}`} alt="..." />
          </div>
          <div className={`carousel-item ${styles['carouselDiv']}`}>
            <img src="/images/slider3.jpg" className={`d-block ${styles[`carouselImage`]}`} alt="..." />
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
    </>
  )
}
export default Carousels;