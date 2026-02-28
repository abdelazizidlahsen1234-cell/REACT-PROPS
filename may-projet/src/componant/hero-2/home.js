

import './home.css';


function Home() {
    return (
        <div className="home-container  rounded-lg m-5">
            <div className="home flex items-center justify-center h-screen ">
                <div className='home-content-container'>
                    <div className="home-content text-center bg-slate-600 bg-opacity-50 p-10 rounded-lg">
                        <h1 className="text-4xl text-lime-300 font-bold mb-4">Welcome to My Portfolio</h1>
                        <p className="text-lg text-white">I am a passionate developer with experience in React, JavaScript, and web development. Explore my projects and skills below.</p>
                    </div>
                    <div>
                        <button className="mt-5 px-6 py-3 bg-lime-200 text-black font-semibold rounded-lg hover:bg-lime-300 transition duration-300">View My Work</button>
                        <button className="mt-5 ml-4 px-6 py-3 bg-transparent border border-lime-200 text-lime-200 font-semibold rounded-lg hover:bg-lime-200 hover:text-black transition duration-300">
                            <a href="#contact">Download cv</a>
                        </button>  
                    </div>
                </div>
            </div>
            
        </div>
    );
}

export default Home;