import './about.css'

function About() {
    return (
      <div className="about-container rounded-lg m-5 ">
        <div className="about">
          <div className="about-content-container">
            <div className="about-content text-center bg-zinc-800  p-10 rounded-lg h-300">
              <h1 className="text-4xl text-lime-300 font-bold mb-4">
                About Me
              </h1>
              <p className="text-8xl leading-tight text-white">
                <span className="text-lime-300">CRAFTING</span> DIGITAL <br />
                EXPERIENCES, BUILDING <br />
                <span className="text-lime-300">SOLUTIONS</span> THAT <br />
                MATTER. TRANSFORMING <br />
                IDEAS INTO <br />
                <span className="text-lime-300">CODE WITH</span> <br />
                PASSION AND <br />
                PRECISION.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
}

export default About;