import { ReactComponent as FormationLogo } from "../../assets/SVGs/cvFormation.svg"
import { ReactComponent as ExpertiseLogo } from "../../assets/SVGs/cvExpertise.svg"
import { ReactComponent as FonctLogo } from "../../assets/SVGs/cvFonct.svg"

const LeftSideCV = ({ profile, user, cvLanguage }) => {
  if (!profile?._id || !user || (!user._id && !user.email)) return <></>

  // Language flag images
  const flagMap = {
    FR: { src: "/france.png", alt: "Français" },
    EN: { src: "/united-states.png", alt: "Anglais" },
    ES: { src: "/spain.png", alt: "Espagnol" },
    IT: { src: "/italy.png", alt: "Italien" },
    DE: { src: "/german.png", alt: "Allemand" },
  };
  return cvLanguage === "fr" ? (
    <div
      id="previewLeftSide"
      className="bg-gradient-to-br from-[rgba(147,169,76,0.87)] to-[#00485F] h-[185mm] overflow-hidden flex flex-col w-[29%] p-3"
    >
      <div className="flex flex-col items-center w-full">
        {profile.images ? (
          <img
            className="flex-none h-36 [aspect-ratio:1] mx-auto border-[3px] border-[#046166] rounded-full"
            src={profile.images || "/placeholder.svg"}
            alt="profile"
          />
        ) : (
          <div className="h-36 [aspect-ratio:1]"></div>
        )}
        {/* Language flags */}
        {profile.langues && (
          <div className="flex flex-row justify-center items-center gap-1.5 mt-2 mb-1">
            {Object.entries(profile.langues)
              .filter(([key, value]) => value && flagMap[key])
              .map(([key]) => (
                <img
                  key={key}
                  src={flagMap[key].src}
                  alt={flagMap[key].alt}
                  title={flagMap[key].alt}
                  className="w-7 h-5 object-cover rounded-md shadow-md"
                  style={{
                    display: "inline-block",
                    border: "none",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
                    background: "#f3f3f3"
                  }}
                />
              ))}
          </div>
        )}
      </div>
      {Array.isArray(profile.formations) && profile.formations.length !== 0 && (
        <ul className="flex flex-col items-start mt-[13px] list-disc list-inside">
          <div className="flex items-baseline space-x-3">
            <FormationLogo className="relative top-1" />
            <h2 id="formation" className="text-lg text-white font-montserrat-bold">
              Formation
            </h2>
          </div>
          <div className="pl-1 mt-0.5">
            {profile.formations.map((formation, index) => (
              <p key={index} className="text-left font-montserrat flex items-start text-xs text-white space-x-2">
                {formation.type ? `${formation.type}: ` : ""}
                {formation.libelle || ""}
              </p>
            ))}
          </div>
        </ul>
      )}
      {Array.isArray(profile.expMetiers) && profile.expMetiers.length !== 0 && (
        <ul id="exMetier" className="flex flex-col items-start mt-2 list-disc list-inside">
          <div className="flex items-center space-x-3">
            <ExpertiseLogo />
            <h2 className="text-lg text-white font-montserrat-bold">Expertise métier</h2>
          </div>
          <div className="pl-1 mt-0.5 list-inside list-disc grid gap-1 grid-cols-2 w-full">
            {profile.expMetiers.map((expertise, index) => (
              <p key={index} className="text-left list-item font-montserrat -pl-2 text-xs text-white">
                {expertise.expertiseName}
              </p>
            ))}
          </div>
        </ul>
      )}
      <div id="exMetier" className="flex flex-col items-start mt-2 list-disc list-inside">
        <div className="flex items-center space-x-3">
          <FonctLogo />
          <h2 className="text-lg text-white font-montserrat-bold">Domaine fonctionnel</h2>
        </div>
        <div className="pl-1 mt-0.5 list-inside list-disc grid gap-1 grid-cols-2 w-full">
          {Array.isArray(profile.expLogicielles) &&
            profile.expLogicielles?.map((expertise, index) => (
              <p key={index} className="text-left font-montserrat list-item text-xs text-white">
                {expertise.expertiseName}
              </p>
            ))}
          {Array.isArray(profile.expTechniques) &&
            profile.expTechniques?.map((expertise, index) => (
              <p key={index} className="text-left font-montserrat list-item text-xs text-white">
                {expertise.expertiseName}
              </p>
            ))}
        </div>
      </div>
    </div>
  ) : (
    <div
      id="previewLeftSide"
      className="bg-gradient-to-br from-[rgba(147,169,76,0.87)] to-[#00485F] h-[185mm] overflow-hidden flex flex-col w-[29%] p-3"
    >
      <div className="flex flex-col items-center w-full">
        {profile.images ? (
          <img
            className="flex-none h-36 [aspect-ratio:1] mx-auto border-[3px] border-[#046166] rounded-full"
            src={profile.images || "/placeholder.svg"}
            alt="profile"
          />
        ) : (
          <div className="h-36 [aspect-ratio:1]"></div>
        )}
        {/* Language flags */}
        {profile.langues && (
          <div className="flex flex-row justify-center items-center gap-1.5 mt-2 mb-1">
            {Object.entries(profile.langues)
              .filter(([key, value]) => value && flagMap[key])
              .map(([key]) => (
                <img
                  key={key}
                  src={flagMap[key].src}
                  alt={flagMap[key].alt}
                  title={flagMap[key].alt}
                  className="w-7 h-5 object-cover rounded-md shadow-md"
                  style={{
                    display: "inline-block",
                    border: "none",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
                    background: "#f3f3f3"
                  }}
                />
              ))}
          </div>
        )}
      </div>
      {Array.isArray(profile.formations_en) && profile.formations_en.length !== 0 && (
        <ul className="flex flex-col items-start mt-[13px] list-disc list-inside">
          <div className="flex items-baseline space-x-3">
            <FormationLogo className="relative top-1" />
            <h2 id="formation" className="text-lg text-white font-montserrat-bold">
              Education
            </h2>
          </div>
          <div className="pl-1 mt-0.5">
            {profile.formations_en.map((formation, index) => (
              <p key={index} className="text-left font-montserrat flex items-start text-xs text-white space-x-2">
                {formation.type ? `${formation.type}: ` : ""}
                {formation.libelle || ""}
              </p>
            ))}
          </div>
        </ul>
      )}
      {Array.isArray(profile.expMetiers) && profile.expMetiers.length !== 0 && (
        <ul id="exMetier" className="flex flex-col items-start mt-2 list-disc list-inside">
          <div className="flex items-center space-x-3">
            <ExpertiseLogo />
            <h2 className="text-lg text-white font-montserrat-bold">Domain Expertise</h2>
          </div>
          <div className="pl-1 mt-0.5 list-inside list-disc grid gap-1 grid-cols-2 w-full">
            {profile.expMetiers.map((expertise, index) => (
              <p key={index} className="text-left list-item font-montserrat -pl-2 text-xs text-white">
                {expertise.expertiseName_en}
              </p>
            ))}
          </div>
        </ul>
      )}
      <div id="exMetier" className="flex flex-col items-start mt-2 list-disc list-inside">
        <div className="flex items-center space-x-3">
          <FonctLogo />
          <h2 className="text-lg text-white font-montserrat-bold">Functional Domain</h2>
        </div>
        <div className="pl-1 mt-0.5 list-inside list-disc grid gap-1 grid-cols-2 w-full">
          {Array.isArray(profile.expLogicielles) &&
            profile.expLogicielles?.map((expertise, index) => (
              <p key={index} className="text-left font-montserrat list-item text-xs text-white">
                {expertise.expertiseName_en}
              </p>
            ))}
          {Array.isArray(profile.expTechniques) &&
            profile.expTechniques?.map((expertise, index) => (
              <p key={index} className="text-left font-montserrat list-item text-xs text-white">
                {expertise.expertiseName_en}
              </p>
            ))}
        </div>
      </div>
    </div>
  );
}

export default LeftSideCV
