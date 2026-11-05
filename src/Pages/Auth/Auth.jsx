import React, { useState, useContext, useEffect } from 'react'
import Classes from './Signup.module.css'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { auth, googleProvider } from '../../Utility/firebase'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { ClipLoader } from 'react-spinners'
import { DataContext } from "../../Components/DataProvider/DataProvider"
import { Type } from '../../Utility/action.Type';

// import LayOut from '../../Components/LayOut/LayOut';

function Auth() {
    const [email, setEmail]=useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState({
        signIn: false,
        signUp: false
    });

    const [{user}, dispatch] = useContext(DataContext);
    const navigate = useNavigate();
    const navStateDate = useLocation();

    // Scroll to top when component mounts
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const googleSignIn = async () => {
        setError('');
        setLoading({ signIn: true, signUp: false });
        signInWithPopup(auth, googleProvider)
            .then((userInfo) => {
                dispatch({ type: Type.SET_USER, user: userInfo.user });
                setLoading({ signIn: false, signUp: false });
                navigate(navStateDate?.state?.redirect || '/');
            })
            .catch((err) => {
                setError(err.message);
                setLoading({ signIn: false, signUp: false });
            });
    };

    const authHandler = async(e, mode) =>{
    e.preventDefault();
    const authMode = mode || e.target.name;
    if (authMode === 'signIn'){

        setLoading({ signIn: true, signUp: false });
        signInWithEmailAndPassword(auth, email, password)
        .then((userInfo) => {
            dispatch({
                type: "SET_USER",
                user: userInfo.user,
        });
        setLoading({ signIn: false, signUp: false });
        navigate(navStateDate?.state?.redirect || "/");
    })
    .catch((err) => {
        setError(err.message);
        setLoading({ signIn: false, signUp: false });
        
    });
} else {
    setLoading({ signIn: false, signUp: true });
    createUserWithEmailAndPassword(auth, email, password)
    .then((userInfo) => {
        dispatch({
        type: "SET_USER",
        user: userInfo.user,
    });
    setLoading({ signIn: false, signUp: false });
    navigate(navStateDate?.state?.redirect || "/");
})
.catch((err) => {
    setError(err.message)
    setLoading({ ...loading, signUp: false });
});

    }
};
    // console.log(password ,email )
return (
    <section className={Classes.login}>
    {/* {logo} */}
    <Link to='/'>
        <img src="https://upload.wikimedia.org/wikipedia/commons/archive/a/a9/20220213013321%21Amazon_logo.svg" alt="" />
    
    </Link>
    {/* {form} */}
<div className={Classes.login_container}>
    <h1>Sign In</h1>

{navStateDate?.state?.msg && (
    <small
        style={{
            padding: "5px",
            textAlign: "center",
            color: "red",
            fontWeight: "bold",
        }}
    >
        {navStateDate?.state?.msg}
    </small>
)}


    <form onSubmit={(e) => authHandler(e, 'signIn')}>
    <div>
        <label htmlFor="email">
            Email
    </label>
        <input 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} type='email' 
            id='email' />
    </div>

    <div>
        <label htmlFor='password'>
            Password
        </label>
        <input 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            type='password' 
            id='password' />
    </div>

    <button 
        name='signIn' 
        type='submit' 
        className={Classes.login_signInButton}>
        {loading.signIn ? (
            <ClipLoader color='#000'size={15} ></ClipLoader>
        ):('Sign In')}
    </button>

    </form>
    {/* {agreement} */}
    <p>
    By signing-in you agree to Amazon's Conditions of Use & Sale. Please see our Privacy Notice, our Cookies Notice and our Interest-Based Ads Notice.
    </p>

    {/* create account button */}
    <button 
        name='signUp'
        type='button'
        onClick={(e) => authHandler(e, 'signUp')}
        className={Classes.login_registerButton}>
        {loading.signUp ? (
            <ClipLoader color='#000'size={15} ></ClipLoader>
        ):(
            'Create your Amazon Account'
        )}
    </button>

    <div className={Classes.divider}>
        <span>or</span>
    </div>

    <button
        type='button'
        onClick={googleSignIn}
        className={Classes.google_button}
        disabled={loading.signIn || loading.signUp}
    >
        <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
        />
        Continue with Google
    </button>
{
    error && (<small style={{color:'red', paddingTop: '5px'}}>{error}</small>)
}
</div>
    </section>
);
}
export default Auth;