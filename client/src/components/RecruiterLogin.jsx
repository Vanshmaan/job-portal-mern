import React, { useContext, useEffect, useState } from 'react';
import { assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';

const RecruiterLogin = () => {
  const [state, setState] = useState('Login');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [image, setImage] = useState(null);
  const [isTextDataSubmitted, setIsTextDataSubmitted] = useState(false);

  const {setShowRecruiterLogin} = useContext(AppContext)

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (state === "SignUp" && !isTextDataSubmitted) {
      setIsTextDataSubmitted(true);
    }
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    return () => {
        document.body.style.overflow = 'unset'
    }
  },[])
  return (
    <div className='absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
      <form
        onSubmit={onSubmitHandler}
        className='relative bg-white p-6 rounded-xl text-slate-500 w-[90%] max-w-sm space-y-3'
      >
        <h1 className='text-center text-xl text-neutral-700 font-medium'>
          Recruiter {state}
        </h1>

        <p className='text-xs text-center'>
          Welcome back! Please sign in to continue
        </p>

        {
          state === "SignUp" && isTextDataSubmitted
            ? <>

            <div className='flex items-center gap-4 my-10'>
                <label htmlFor='image'>
                    <img className='w-16 rounded-full cursor-pointer' src={image ? URL.createObjectURL(image) : assets.upload_area}alt=''/>
                    <input onChange={e => setImage(e.target.files[0])} type = "file" id = "image" hidden />
                </label>
                <p>Upload Company <br /> logo </p>
            </div>
            </>
            : <>
              {state !== 'Login' && (
                <div className='border px-3 py-1.5 flex items-center gap-2 rounded-full'>
                  <img src={assets.person_icon} alt='' className='w-4 h-4' />
                  <input
                    className='outline-none text-xs w-full'
                    onChange={e => setName(e.target.value)}
                    value={name}
                    type='text'
                    placeholder='Company Name'
                    required
                  />
                </div>
              )}

              <div className='border px-3 py-1.5 flex items-center gap-2 rounded-full'>
                <img src={assets.email_icon} alt='' className='w-4 h-4' />
                <input
                  className='outline-none text-xs w-full'
                  onChange={e => setEmail(e.target.value)}
                  value={email}
                  type='email'
                  placeholder='Email'
                  required
                />
              </div>

              <div className='border px-3 py-1.5 flex items-center gap-2 rounded-full'>
                <img src={assets.lock_icon} alt='' className='w-4 h-4' />
                <input
                  className='outline-none text-xs w-full'
                  onChange={e => setPassword(e.target.value)}
                  value={password}
                  type='password'
                  placeholder='Password'
                  required
                />
              </div>
            </>
        }

       {state === 'Login' && <p className='text-xs text-blue-600 cursor-pointer text-center'>
          Forgot Password?
        </p>} 

        <button
          type="submit"
          className='w-full bg-blue-600 text-white py-1.5 rounded-full text-sm'
        >
          {state === 'Login'
            ? 'login'
            : isTextDataSubmitted
              ? 'create account'
              : 'Next'}
        </button>

        {
          state === 'Login'
            ? <p className='text-center text-xs'>
                Don't have an account?{' '}
                <span
                  className='text-blue-600 cursor-pointer'
                  onClick={() => setState("SignUp")}
                >
                  Sign Up
                </span>
              </p>
            : <p className='text-center text-xs'>
                Already have an account{' '}
                <span
                  className='text-blue-600 cursor-pointer'
                  onClick={() => setState("Login")}
                >
                  Login
                </span>
              </p>
        }
        <img onClick={() => setShowRecruiterLogin(false)} className="absolute top-5 right-5 cursor-pointer" src={assets.cross_icon} alt='' />
      </form>
    </div>
  );
};

export default RecruiterLogin;
