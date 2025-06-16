import "../../css/home.css";
import data from "../../static/fr.json"
/*
@Author: Maryem ZAGHDOUDI- Anas ZAGHOUANI
@Description: Director slider of the home page
*/
function Director() {


  return (
    <div className="bg-white mx-16 pl-0 lg:mr-0 my-8 rounded-lg lg:rounded-r-none lg:my-20 lg:ml-28 lg:border-l-3xl lg:rounded-l-[75px] lg:pr-28 lg:h-[600px]">
      <div className=" mx-auto">
        <div className="flex flex-col lg:flex-row  ">
        <div className=" md:mb-0 flex flex-col items-center">
          <img
          src={data.home.image.src}
            alt={data.home.image.alt}
            width={data.home.image.width}
            className="lg:h-[600px] aspect-auto rounded-lg  rounded-b-none lg:rounded-r-none lg:rounded-l-[75px] object-cover"
          />
        </div>
          <div className="lg:w-6/12 text-left lg:text-lg flex flex-col lg:gap-8 gap-2 justify-center px-6 pb-6">
            <h1 className="mb-4 font-semibold text-3xl lg:text-4xl">{data.home.titles.mainTitle}</h1>
            <p className="mb-5">
              {data.home.paragraph.mainParagraph}
            </p>
            <div className="flex items-center">
              <i className="fa fa-circle pr-3" aria-hidden="true"></i>
              <h5>
                <span
                  className="font-semibold">{data.home.signature.author}</span> -{" "}
                <span
                  className={`font-${data.home.signature.fontWeight} `}>{data.home.titles.mainTitle}</span>
              </h5>
              <i className="fa fa-circle pl-3" aria-hidden="true"></i>
            </div>
          </div>
        </div>
      </div>
    </div>

  );
}

export default Director;
