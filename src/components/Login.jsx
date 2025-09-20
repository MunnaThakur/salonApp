import captcha from '../assets/recaptcha-icon.png';
const Login = () => {
  return (
    <>
      <div className="container">
        <div className="row justify-content-center mt-4">
          <h3 className='fw-normal fw-bold' style={{color: "#3f3e3e"}}><center>Login/Register</center></h3>
          <h4 className='fw-normal fw-bold' style={{color: "#3f3e3e"}}><center>Great to have you back!</center></h4>
        </div>
        <div className="row justify-content-center p-4">
          <div className="col-md-5 px-4 py-4" style={{ border: "4px dotted rgb(193 181 181)", padding: "15px", borderRadius: "8px" }}>
            <form>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email Id*</label>
                <input type="email" className="form-control" id="email" placeholder="" />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password*</label>
                <a href="#" style={{float: 'right', textDecoration:'none', color: '#696969'}}>Forgot Password</a>
                <input type="password" className="form-control" id="password" placeholder="" />
              </div>
              <div className="mb-3 form-check">
                <input type="checkbox" className="form-check-input border border-dark" id="rememberMe" />
                <label className="form-check-label" style={{color:'#696969'}} htmlFor="rememberMe">Remember me</label>
              </div>
              <div className="col-10 d-flex justify-content-between align-items-center bs-emphasis-color-light p-3 border" style={{backgroundColor: '#f9f9f9'}}>
                <div>
                  <input type="checkbox" className="form-check-input p-3 border border-dark" id="terms" />
                  <label className="form-check-label m-2 align-items-center" htmlFor="terms">I'm not a robot</label>
                </div>
                <div>
                  <img src={captcha} alt="" style={{height: "50px"}}/>
                </div>
              </div>
              <div className="mb-3 text-center">
                <button type="submit" className="btn btn-dark mt-4" style={{paddingLeft:"90px", paddingRight:"90px"}} >SIGN IN TO YOUR ACCOUNT</button> 
              </div>
            </form>
          </div>
        </div>
        <div className="d-flex align-items-center justify-content-center gap-1 mb-5">
          <p style={{color:'#3f3e3e',fontWeight:"bold"}}>Not a member?</p>
          <a href="#" className='mb-3' style={{color:'#3f3e3e',fontWeight:"bold"}}>Create a account</a>
        </div>
      </div>
    </>
  )
}
export default Login;
