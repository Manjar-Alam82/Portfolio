import './Contact.css';

function Contact() {
  return (
    <div id='Contact' className="cont-6">
      <h1 className='contact0'> Contact Me </h1>
      
      <div className="contact-box">
        {/* Left Side */}
        <div className='contact1'>
          <p className='gh'> 
            <i className="fas fa-map-marker-alt"></i> MY LOCATION: 
          </p>
          <p className='ghh'> New Delhi, Delhi 110025 </p>

          <p className='hgf'> 
            <i className="fas fa-headphones"></i> CONTACT NUMBER: 
          </p>
          <p className='ghj'> +918252486411 </p>

          <p className='email'> 
            <i className="fas fa-envelope"></i> EMAIL US: 
          </p>
          <p className='jhg'> manjarmd690@gmail.com </p>
          
          <h4 className="social-title">SOCIALS</h4>
          <ul className='icon1'>
            <li><a href="www.facebook.com"><i className="fab fa-facebook-f"></i></a></li>
            <li><a href="#"><i className="fab fa-twitter"></i></a></li>
            <li><a href="#"><i className="fab fa-linkedin-in"></i></a></li>
            <li><a href="#"><i className="fab fa-github"></i></a></li>
          </ul>
        </div>

        {/* Right Side */}
        <div className='contact2'>
          <form>
            <label className='hi'>FULL NAME </label>
            <div className="input-box">
              <input type="text" placeholder=' Enter your name' />
              <i className="fas fa-user icon"></i>
            </div>

            <label className='hhh'> EMAIL ADDRESS </label>
            <div className="input-box">
              <input type="email" placeholder=' Enter your email' />
              <i className="fas fa-envelope icon"></i>
            </div>

            <label className='h12'> SUBJECT </label>
            <div className="input-box">
              <input type="text" placeholder=' Enter your subject' />
              <i className="fas fa-user icon"></i>
            </div>

            <label className='h43'> YOUR MESSAGE </label>
            <div className="input-box">
              <textarea placeholder=' Enter your message'></textarea>
              <i className="fas fa-comment-dots icon"></i>
            </div>

            <button className='h55'> 
              Send Your Message <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
export default Contact;



