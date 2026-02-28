import './skills.css';
import image10 from '../../skills/CSS.png';
import image11 from "../../skills/HTML.png";
import image12 from "../../skills/JAVASCRIPT.png";
import image13 from "../../skills/TYPESCRIPT.png";
import image14 from "../../skills/VSCODE.png";
import image15 from "../../skills/csharp.png";
import image16 from "../../skills/framermotion.png";
import image17 from "../../skills/git.png";
import image18 from "../../skills/laravel.png";
import image19 from "../../skills/next.png";
import image20 from "../../skills/node.png";
import image21 from "../../skills/php.png";
import image22 from "../../skills/react.png";
import image23 from "../../skills/tailwind.png";
import image24 from "../../skills/vue.png";
import image25 from "../../skills/csharp.png";




function Skills() {
    return (
        <div className=" skills-section m-5 pt-5 bg-black rounded-lg shadow-md">
            <div className="  container  mx-auto px-4">
                <h2 className=" text-lime-300 text-8xl font-bold text-center mb-12">My Skills</h2>
                <div className="  gap-8  ">
                    <div className=" grid grid-cols-3 gap-4 mt-10   skill-card bg-black  ">
                        <img src={image10} alt="CSS Icon" className=" mx-auto " />
                        <img src={image11} alt="HTML Icon" className="mx-auto " />
                        <img src={image12} alt="JavaScript Icon" className="mx-auto " />
                        <img src={image13} alt="React Icon" className="mx-auto " />
                        <img src={image14} alt="Tailwind Icon" className="mx-auto " />
                        <img src={image15} alt="GitHub Icon" className="mx-auto " />
                        <img src={image16} alt="VS Code Icon" className="mx-auto " />
                        <img src={image17} alt="Framer Motion Icon" className="mx-auto " />
                        <img src={image18} alt="Laravel Icon" className="mx-auto " />
                        <img src={image19} alt="Next.js Icon" className="mx-auto " />
                        <img src={image20} alt="Node.js Icon" className="mx-auto " />
                        <img src={image21} alt="PHP Icon" className="mx-auto " />
                        <img src={image22} alt="React Icon" className="mx-auto " />
                        <img src={image23} alt="Tailwind Icon" className="mx-auto " />
                        <img src={image24} alt="Vue.js Icon" className="mx-auto " />
                        <img src={image25} alt="C# Icon"  className="mx-auto "/>
                    </div>
                </div>
            </div>
        </div>
    );
}


export default Skills;