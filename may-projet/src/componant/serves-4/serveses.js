import './serveses.css'
import image1 from '../../images/bouananicouture.png'
import image2 from "../../images/centrejeunesse.png";
import image3 from "../../images/dentalhouse.png";
import image4 from "../../images/ladrissiwebsite.png";
import image5 from "../../images/lawyer.png";
import image6 from "../../images/projecteurlogo.png";
import image7 from "../../images/solicode.png";
import image8 from "../../images/visitevirt.png";
import image9 from "../../images/wdevicon.png";








function Serveses() {
    return (
        <div className='serveses'>
                <div className="serveses-container rounded-lg m-5 ">
                    <div className="serveses ">
                        <div className="serveses-content-container">
                            <div className="serveses-content text-center bg-zinc-800  p-10 rounded-lg h-300">
                                <h1 className="text-4xl text-lime-300 font-bold mb-4">
                                    <img src={image9} alt="Web Development Icon" className="inline-block w-10 h-10 mr-2" />
                                    Services
                                </h1>
                                <p className="text-8xl leading-tight text-white">   
                                    <span className="text-lime-300">WEB DEVELOPMENT</span> <br />
                                    CRAFTING DYNAMIC <br />
                                    AND RESPONSIVE <br />
                                    WEBSITES THAT <br />
                                    ENGAGE USERS AND <br />
                                    DELIVER EXCEPTIONAL <br />
                                    DIGITAL EXPERIENCES.
                                </p>
                                <div className="serveses-images grid grid-cols-3 gap-4 mt-10">
                                    <img className="rounded-lg shadow-md" src={image1} alt="Project 1" />
                                    <img className="rounded-lg shadow-md" src={image2} alt="Project 2" />
                                    <img className="rounded-lg shadow-md" src={image3} alt="Project 3" />
                                    <img className="rounded-lg shadow-md" src={image4} alt="Project 4" />
                                    <img className="rounded-lg shadow-md" src={image5} alt="Project 5" />
                                    <img className="rounded-lg shadow-md" src={image6} alt="Project 6" />
                                    <img className="rounded-lg shadow-md" src={image7} alt="Project 7" />
                                    <img className="rounded-lg shadow-md" src={image8} alt="Project 8" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        </div>
    );

}

export default Serveses;