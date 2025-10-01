
import './Home.css';
import manjar from '../../assets/manjar.jpg';
function Home() {


    return (

        <div className="cont-1">

            <div className='manjarhome'>
                <h4 className='m'> There! </h4>
                <h3 className='m0'> I'Am Manjar Alam </h3>
                <h1 className='m1'>Frontend Developer  </h1>
                <button className='m2'>Contect Me </button>
                
            </div>

            <div className='manjarsphoto'>
                <img src={manjar} alt="" />
                <ul className='icon'>
                    <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-linkedin-in"></i></a></li>
                    <li><a href="#"><i className="fab fa-pinterest"></i></a></li>
                    
                </ul>

            </div>
        </div>
    )
}
export default Home;











