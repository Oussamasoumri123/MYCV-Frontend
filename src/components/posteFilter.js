import { useEffect } from "react";
import { getAllPostesName } from "../Redux/listePostesNameReducer";
import { profileActions } from "../Redux/profileReducer";
import TextData from "../static/fr.json";
import Select from "react-select";
import { useDispatch, useSelector } from "react-redux";
import { useContext } from "react";
import { CreateProfileContext } from "../pages/CreateProfileLayout"
const PosteFilter = (props) => {
  const type = props.type;
  const CreateContext = useContext(CreateProfileContext)
  const isSearchable = true;
  const { value: postes } = useSelector((state) => state.poste);
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profil);
  // const auth = useSelector((state) => state.auth);

  /**
 * @author Dorsaf Elhamedi
 * Récupérer la liste des postes
 */
  useEffect(() => {
    dispatch(getAllPostesName());
  }, [dispatch]);


  /**
   * @author Dorsaf Elhamedi
   * Créer la liste d'options pour le composant Select à partir de la liste des postes.
   */
  const posteOptions = postes.map((poste) => ({
    value: poste._id,
    label: profile.cvLanguage === 'fr' ? poste.posteName : poste.posteName_en || poste.posteName, // Fallback to French
  }));


  /**
   * @author Dorsaf Elhamedi
   *Mettre à jour la variable 'selectedPoste' avec la valeur de la poste sélectionnée (selectedOption).
   */
  const handleSelectPosteChange = (selectedOption) => {
    // ? reset all expertises
    if (type === "create") {
      CreateContext.setFormData({
        ...CreateContext.formData,
        "expMetiers": [],
        "expLogicielles": [],
        "expTechniques": [],
        "competences": [],
        "poste": selectedOption.value
      })
    }
    dispatch(
      profileActions.updatePoste(selectedOption.value)
      // profileActions.updatePoste({ poste: selectedOption.value ?? null })
    );
  };


  // /**
  //  * @author Dorsaf Elhamedi
  //  *Création d'une variable dans le localStorage ("posteName") contenant le nom du poste sélectionné.
  //  *Cette variable sera utilisée ultérieurement lors de la récupération de la liste des compétences et expertises.
  //  */
  // useEffect(() => {
  //   localStorage.setItem("posteName", selectedPoste);
  // }, [selectedPoste]);

  const updatePosteYearsInfo = (e) => {
    if (type === "create") {
      CreateContext.handleChangeFormData("experienceYears", e.target.value);
    }
    // dispatch(profileActions.updateUser({ user: auth.user }));
    dispatch(profileActions.updateExperienceYears(e.target.value));
  };

  const defaultSelectedPoste = postes?.find((poste) => (props.type === "create" ? CreateContext.formData : profile).poste === poste._id)
  return (
    <div>

      <div className="flex  flex-col justify-start gap-y-4">
        <div className="d-flex w-50">
          <h1 className=" text-start text-chicago-700 font-semibold pb-1 text-sm">
            {TextData.profile.placeholders.poste}
          </h1>
          <div className="col-12">
            {/* @author Dorsaf Elhamedi
               *Affichage d'un message lors du chargement ou en cas d'erreur.
               */}



            {/* @author Dorsaf Elhamedi
               *Utilisation du composant Select-React, intégrant la liste des postes, avec la possibilité de rechercher un nom de poste.
               */}

            <Select
              className="basic-single z-10 border border-neutral-300  rounded-md"
              classNamePrefix="select"
              placeholder={defaultSelectedPoste?.posteName || "Choisir poste Actuelle"}
              defaultValue={posteOptions.length > 0 ? "Select Poste" : null}
              isSearchable={isSearchable}
              name="color"
              onChange={handleSelectPosteChange}
              options={posteOptions}
              styles={{
                control: (provided, state) => ({
                  ...provided,
                  backgroundColor: "white",
                  // borderColor: state.isFocused ? "#93a84f" : "#93a84f",
                  position: "relative",
                  zIndex: 3,
                }),
                option: (provided, state) => ({
                  ...provided,
                  backgroundColor: state.isSelected
                    ? "rgba(147, 168, 76, 0.7)"
                    : "white",
                  color: state.isSelected ? "white" : "black",
                  borderRadius: "6px",
                  "&:hover": {
                    backgroundColor: "rgba(147, 168, 76, 0.5)",
                  },
                }),
              }}
            />
          </div>
        </div>
        <div className="flex flex-col">
          <h1 className=" text-start text-chicago-700 font-semibold pb-1 text-sm">
            {TextData.profile.placeholders.years}
          </h1>
          <input
            aria-label="Nombres d'années"
            className=" border-2 grow rounded-md px-2 py-1.5 border-neutral-300 outline-none text-neutral-700 duration-200 focus:border-greenTW ring-offset-1"
            id="years"
            name="years"
            label={TextData.profile.placeholders.years}
            type="number"
            defaultValue={(type === "create" ? CreateContext.formData : profile).experienceYears}
            onChange={(e) => updatePosteYearsInfo(e)}
            min={0}
          />
        </div>
      </div>
    </div>
  );
};
export default PosteFilter;
