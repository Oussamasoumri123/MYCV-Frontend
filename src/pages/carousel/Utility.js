import "../../css/home.css";
import data from "../../static/fr.json"
import img from "../../assets/tw_white.png"
import { Link } from "react-router-dom";/*
@Author: Maryem ZAGHDOUDI
@Description: Utility slider of the home page
*/
const gradientStyle = {
    background: 'linear-gradient(to right bottom, #0a4575, #93a84c)',
};
function Utility() {
    return (
        <div className="bg-white mr-16 my-8 lg:my-20 lg:border-l-3xl lg:rounded-r-[75px] lg:pl-28 "  >
            <div className="mx-auto">
                <div className="flex flex-col lg:flex-row h-530 ">
                    <div className="lg:w-8/12 text-left lg:text-lg flex flex-col lg:gap-8 gap-2 justify-center px-6 pb-6">
                        <h1 className="mb-4 font-semibold text-3xl lg:text-4xl">Portail de Collaboration : Liens Utiles pour l'Equipe</h1>
                        <p className="mb-5">
                            {data.home.paragraph.UtilityParagraph} <br></br>
                            <Link to="/utility" className="text-greenTW font-semibold">
                                Lire la suite...
                            </Link>
                        </p>
                        <div className="flex items-center">
                            <i className="fa fa-circle pr-3" aria-hidden="true"></i>
                            <h5>
                                <span
                                    className="font-semibold">{data.home.signature.secondAuthor}</span> -{" "}
                                <span
                                    className={`font-${data.home.signature.fontWeight} `}>{data.home.titles.utilityTitle}</span>
                            </h5>
                            <i className="fa fa-circle pl-3" aria-hidden="true"></i>
                        </div>
                    </div>
                    <div style={gradientStyle} className="rounded-lg lg:border-l-3xl lg:rounded-r-[75px] lg:h-[600px] flex items-center justify-center">
                        <img
                            src={img}
                            alt={data.home.image.alt}
                            width={data.home.image.width}
                            className="aspect-auto"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Utility;
