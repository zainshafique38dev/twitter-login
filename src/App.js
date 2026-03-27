
import './App.css';

function App() {
  return (
    <div className="App">
      <div className='logo-box'>
        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/6/60/Twitter_bird_logo_2012.svg/1200px-Twitter_bird_logo_2012.svg.png" alt="Twitter Logo" className='logo'/>
      <h2>Sign In to Twitter</h2>
      <button>
        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/6/60/Twitter_bird_logo_2012.svg/1200px-Twitter_bird_logo_2012.svg.png" alt="Twitter Logo" />
        Sign in with Google
      </button>
      <button>
        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/6/60/Twitter_bird_logo_2012.svg/1200px-Twitter_bird_logo_2012.svg.png" alt="Twitter Logo" />
        Sign in with Google
      </button>
      <hr></hr>
      <span>Or</span>
      <form >
        <input type="text" placeholder='Phone email or username' />
        <button>Next</button>
       
      </form>
      <button>Forget Password</button>
      <p>Dont have an account <a>Sign Up</a></p>
      </div>
    </div>
  );
}

export default App;
