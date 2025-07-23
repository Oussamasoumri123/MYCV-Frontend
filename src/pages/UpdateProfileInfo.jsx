import React, { useContext, useEffect, useState } from "react";
import TextData from "../static/fr.json";
import data from "../static/fr.json";
import { useDispatch, useSelector } from "react-redux";
import { profileActions } from "../Redux/profileReducer";
import Loader from "../components/Loader/Loader";
import { ReactComponent as EditIcon } from "../assets/SVGs/pencil.svg";
import { ReactComponent as CheckIcon } from "../assets/SVGs/check.svg"
import { useRequest } from "../hooks/useRequest";
import { useNavigate } from "react-router-dom";
import Select from "react-select"
import { CreateProfileContext } from "./CreateProfileLayout";
import { getAllPostesName } from "../Redux/listePostesNameReducer";
import ImageUploadUpdateStep from "../components/UpdateProfile/ImageUploadUpdateStep";
import EditablePhoneNumberField from "../components/EditablePhoneNumberField";
import Sidebar from "../components/SideBar";
import FooterBase from "../components/FooterBase";

/**
 * @author Oussama EL BENNEY
 */
const UpdateProfileInfo = () => {
    const dispatch = useDispatch();
    const history = useNavigate();
    const profile = useSelector((state) => state.profil);
    const user = useSelector((state) => state.auth.user);
    console.log("user", user)
    console.log("profile", profile)
    const [eventType, setEventType] = useState("disabled");
    const [isValid, setIsValid] = useState(true)
    const [errorMessage, setErrorMessage] = useState("");
    const [grades, setGrades] = useState([])
    const [metiers, setMetiers] = useState([])
    const type = "update";
    const CreateContext = useContext(CreateProfileContext)
    const isSearchable = true;
    const { value: postes, loading, error } = useSelector((state) => state.poste);

    //description
    /*  const updateDescription = (value) => {
       // update form data
       dispatch(profileActions.updateDescription({ value }));
     }; */

    const { doRequest: UpdateProfileRequest, errors: UpdateProfileErrors, isLoading } = useRequest({
        url: "/profil/update",
        method: "put",
        onSuccess: (data) => {
            // dispatch(getProf)
            history("/Profil");
        }
    })
    const { doRequest: updateTelNumber } = useRequest({
        url: `/user/${user._id}`,
        method: "put",
        onError: (error) => {
            console.log(error)
        },
    })

    const handleSave = async (event) => {
        event.preventDefault()
        if (isValid) {
            setEventType("loading")
            console.log(profile.grade ? profile.grade._id : null)
            await updateTelNumber({ telephone: user.telephone, pays: user.pays })
            await UpdateProfileRequest({
                ...profile,
                grade: profile.grade ? profile.grade._id : null,
                metier: profile.metier ? profile.metier._id : null,
                images: profile.images ? profile.images : null,
                poste: profile.poste?._id || null
            });

            setEventType("disabled");
        }
    };

    //langue

    const updateLangue = (e) => {
        dispatch(
            profileActions.updateLangue({
                name: e.target.name,
                value: e.target.checked,
            })
        );
    };

    const { doRequest: getRanksList } = useRequest({
        url: "/grade/getAllGrades",
        method: "get",
        onSuccess: (data) => {
            if (data?.message && data.message.length) {
                setGrades(data.message)
            }
        }
    });

    const { doRequest: getMetiersList } = useRequest({
        url: "/metier/getAllMetiers",
        method: "get",
        onSuccess: (data) => {
            if (data?.message && data.message.length) {
                setMetiers(data.message)
            }
        }
    });
    // const gradeOptions = grades?.map((element) => ({ value: element.gradeName, label: element.gradeName }))
    // const metierOptions = metiers?.map((element) => ({ value: element.metierName, label: element.metierName }))

  const gradeOptions = grades?.map((element) => ({
    value: element._id,
    label: profile.cvLanguage === 'fr' ? element.gradeName : element.gradeName_en || element.gradeName, // Fallback to French if English is missing
  }));

  const metierOptions = metiers?.map((element) => ({
    value: element._id,
    label: profile.cvLanguage === 'fr' ? element.metierName : element.metierName_en || element.metierName, // Fallback to French if English is missing
  }));

    useEffect(() => {
        getRanksList()
        getMetiersList()
    }, [])

    const handleGradeChange = (selectedOption) => {
      const selectedGrade = grades.find((element) => element._id === selectedOption.value);
        dispatch(profileActions.updateGrade({ grade: selectedGrade ?? null }))
    }
    const handleMetierChange = (selectedOption) => {
      const selectedMetier = metiers.find((element) => element._id === selectedOption.value);
        dispatch(profileActions.updateMetier({ metier: selectedMetier ?? null }))
    }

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
    // const posteOptions = postes.map((poste) => ({
    //     value: poste._id,
    //     label: poste.posteName,
    // }));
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
        const poste = postes?.find((poste) => selectedOption.value === poste._id)
        dispatch(
            profileActions.updatePoste(poste)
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
    const defaultSelectedPoste = postes?.find((poste) => profile.poste?._id === poste._id)

    return (
        <React.Fragment>
            <div className="grid grid-cols-6">
                <div className="col-span-1">
                    <Sidebar />
                </div>
                <div className="col-span-5 bg-[#F8F8F8] p-8">
                    <div
                        className="relative bg-white box-border px-6 py-4 md:rounded-xl md:shadow-sm shadow-neutral-50 items-start w-full">hohhohoho
                        <div className="h-min flex flex-col items-center gap-2 md:rounded-xl my-4">
                            <div className="lg:w-2/5 flex flex-col items-center">
                                <ImageUploadUpdateStep initialImage={profile.images} />
                            </div>
                        </div>
                        <div className="px-6">
                            <EditablePhoneNumberField country={user.pays} initialValue={user.telephone} />
                        </div>
                        {/*// A propos moi */}
                        <div>
                            <div className="bg-white px-6 py-4 md:rounded-[35px] flex flex-col gap-6 w-full">
                                {/*Poste actuelle */}
                                {/*<PosteFilter classes={"flex-row gap-x-4"} />*/}
                                <div>

                                    <div className="flex flex-row items-center justify-start gap-x-4">
                                        <div className="flex flex-col w-1/2">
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
                                                    placeholder={
                                                      defaultSelectedPoste
                                                        ? profile.cvLanguage === 'fr'
                                                          ? defaultSelectedPoste.posteName
                                                          : defaultSelectedPoste.posteName_en || defaultSelectedPoste.posteName
                                                        : "Choisir poste Actuelle"
                                                    }
                                                    defaultValue={posteOptions.length > 0 ? "Select Poste" : null}
                                                    isSearchable={isSearchable}
                                                    name="color"
                                                    onChange={handleSelectPosteChange}
                                                    options={posteOptions}
                                                    isDisabled={eventType === "disabled"}
                                                    styles={{
                                                        control: (provided, state) => ({
                                                            ...provided,
                                                            backgroundColor: eventType === "disabled" ? "#f3f3f3" : "white",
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
                                        <div className="flex flex-col w-1/2">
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
                                                readOnly={eventType === "disabled"}
                                            />
                                        </div>
                                    </div>

                                </div>
                                {/*added metier*/}
                                <div className="flex flex-row items-center justify-start gap-x-4">
                                    <div className="flex flex-col w-1/2">
                                        <label className="text-start text-lime-800 font-semibold text-sm">Métier</label>
                                        <Select
                                            className="basic-single z-1"
                                            classNamePrefix="select"
                                            placeholder={
                                              profile.metier
                                                ? profile.cvLanguage === 'fr'
                                                  ? profile.metier.metierName
                                                  : profile.metier.metierName_en || profile.metier.metierName
                                                : "Choisir votre métier"
                                            }
                                            defaultValue={metierOptions.length > 0 ? "Choisir votre métier" : null}
                                            isSearchable={false}
                                            name="color"
                                            onChange={handleMetierChange}
                                            options={metierOptions}
                                            isDisabled={eventType === "disabled"}
                                            styles={{
                                                control: (provided, state) => ({
                                                    ...provided,
                                                    backgroundColor: eventType === "disabled" ? "#f3f3f3" : "white",
                                                    borderColor: state.isFocused ? "#93a84f" : "#93a84f",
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
                                    <div className="flex flex-col w-1/2">
                                        <label className=" text-start text-lime-800 font-semibold text-sm">Grade</label>
                                        <Select
                                            className="basic-single z-0"
                                            classNamePrefix="select"
                                            placeholder={
                                              profile.grade
                                                ? profile.cvLanguage === 'fr'
                                                  ? profile.grade.gradeName
                                                  : profile.grade.gradeName_en || profile.grade.gradeName
                                                : "Choisir votre grade"
                                            }
                                            defaultValue={gradeOptions.length > 0 ? "Choisir votre grade" : null}
                                            isSearchable={false}
                                            name="color"
                                            onChange={handleGradeChange}
                                            options={gradeOptions}
                                            isDisabled={eventType === "disabled"}
                                            styles={{
                                                control: (provided, state) => ({
                                                    ...provided,
                                                    backgroundColor: eventType === "disabled" ? "#f3f3f3" : "white",
                                                    borderColor: state.isFocused ? "#93a84f" : "#93a84f",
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
                                {/* {profile.poste ? (
          <div className="flex  flex-col justify-start gap-y-5">
            <div className="flex flex-col  ">
              <h1 className=" text-start text-lime-800 font-semibold  text-sm">
                {TextData.profile.placeholders.poste}
              </h1>

              <input
                type="text"
                aria-label="Poste Actuelle"
                className=" border-2 grow rounded-md px-2 py-2 border-neutral-300 outline-none text-neutral-700 duration-200 focus:border-greenTW ring-offset-1"
                id="name"
                name="name"
                label={TextData.profile.placeholders.poste}
                defaultValue={profile.poste?.name}
                onChange={(e) => updatePosteInfo(e)}
              />
            </div>
            <div className="flex flex-col">
              <h1 className=" text-start text-lime-800 font-semibold  text-sm">
                {TextData.profile.placeholders.years}
              </h1>
              <input
                aria-label="Nombres d'années"
                className=" border-2 grow rounded-md px-2 py-2 border-neutral-300 outline-none text-neutral-700 duration-200 focus:border-greenTW ring-offset-1"
                id="years"
                name="years"
                label={TextData.profile.placeholders.years}
                type="number"
                defaultValue={profile.poste?.years}
                onChange={(e) => updatePosteInfo(e)}
                min={0}
              />
            </div>
          </div>
        ) : (
          ""
        )} */}
                            </div>
                            {/*Langues */}
                            {profile.langues ? (
                                <>
                                    <div className="bg-white md:rounded-[35px] w-full px-6 mt-4">
                                        <fieldset>
                                            <legend className="text-start text-chicago-700 font-semibold pb-2 text-sm">
                                                {data.profile.placeholders.repertoireLangues}
                                            </legend>
                                        </fieldset>
                                        <div className="flex flex-col justify-around flex-wrap gap-x-2 gap-y-3">
                                            <div className="flex flex-row items-center gap-0.5 ">
                                                <input
                                                    className="form-check-input accent-lime-600 mr-1"
                                                    type="checkbox"
                                                    checked={profile.langues?.FR}
                                                    id="FR"
                                                    name="FR"
                                                    onChange={updateLangue}
                                                    disabled={eventType === "disabled"}
                                                />
                                                <img
                                                    className="w-6 h-4"
                                                    alt={TextData.profile.flags.FR.alt}
                                                    src={TextData.profile.flags.FR.imageSrc}
                                                />
                                                <label className="form-check-label" htmlFor="FR">
                                                    {TextData.profile.flags.FR.fullName}{" "}
                                                </label>
                                            </div>
                                            <div className="flex flex-row items-center gap-0.5 ">
                                                <input
                                                    className="form-check-input accent-lime-600 mr-1"
                                                    type="checkbox"
                                                    checked={profile.langues?.EN}
                                                    id="EN"
                                                    name="EN"
                                                    onChange={updateLangue}
                                                    disabled={eventType === "disabled"}
                                                />
                                                <img
                                                    className="w-6 h-4"
                                                    alt={TextData.profile.flags.EN.alt}
                                                    src={TextData.profile.flags.EN.imageSrc}
                                                />
                                                <label className="form-check-label" htmlFor="EN">
                                                    {TextData.profile.flags.EN.fullName}{" "}
                                                </label>
                                            </div>
                                            <div className="flex flex-row items-center gap-0.5">
                                                <input
                                                    className="form-check-input accent-lime-600 mr-1"
                                                    type="checkbox"
                                                    checked={profile.langues?.ES}
                                                    id="ES"
                                                    name="ES"
                                                    onChange={updateLangue}
                                                    disabled={eventType === "disabled"}
                                                />
                                                <img
                                                    className="w-6 h-4"
                                                    alt={TextData.profile.flags.ES.alt}
                                                    src={TextData.profile.flags.ES.imageSrc}
                                                />
                                                <label className="form-check-label" htmlFor="ES">
                                                    {TextData.profile.flags.ES.fullName}{" "}
                                                </label>
                                            </div>
                                            <div className="flex flex-row items-center gap-0.5">
                                                <input
                                                    className="form-check-input accent-lime-600 mr-1"
                                                    type="checkbox"
                                                    checked={profile.langues?.IT}
                                                    id="IT"
                                                    name="IT"
                                                    onChange={updateLangue}
                                                    disabled={eventType === "disabled"}
                                                />
                                                <img
                                                    className="w-6 h-4"
                                                    alt={TextData.profile.flags.IT.alt}
                                                    src={TextData.profile.flags.IT.imageSrc}
                                                />
                                                <label className="form-check-label" htmlFor="IT">
                                                    {TextData.profile.flags.IT.fullName}{" "}
                                                </label>
                                            </div>
                                            <div className="flex flex-row items-center gap-0.5">
                                                <input
                                                    className="form-check-input accent-lime-600 mr-1"
                                                    type="checkbox"
                                                    checked={profile.langues?.DE}
                                                    id="DE"
                                                    name="DE"
                                                    onChange={updateLangue}
                                                    disabled={eventType === "disabled"}
                                                />
                                                <img
                                                    className="w-6 h-4"
                                                    alt={TextData.profile.flags.DE.alt}
                                                    src={TextData.profile.flags.DE.imageSrc}
                                                />
                                                <label className="form-check-label" htmlFor="DE">
                                                    {TextData.profile.flags.DE.fullName}{" "}
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                ""
                            )}
                        </div>

                        {(eventType === "editing") &&
                            <>
                                <button type="submit" onClick={handleSave}
                                    className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><CheckIcon
                                        className="h-5 w-5 fill-neutral-500 hover:fill-greenTW  duration-200 cursor-pointer" />
                                </button>
                                {/*add dismiss button to dismiss changes made and return to initial state */}
                                {/*<button type="button" onClick={handleDissmiss} className='right-12 bottom-4 absolute text-red-500 hover:bg-red-500/20 py-0.5 px-2 rounded '>X</button>*/}
                            </>
                        }
                        {(eventType === "disabled") &&
                            <button type="button" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'>
                                <EditIcon
                                    onClick={() => setEventType("editing")}
                                    className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" />
                            </button>}
                        {(eventType === "loading") &&
                            <button type="button" className='absolute bottom-4 right-4 hover:bg-greenTW/20 p-1 rounded'>
                                <Loader
                                    size="15px" border="2px" color="#93a84c" /></button>}
                        {(!isValid && eventType === "editing") &&
                            <p className='text-xs absolute -bottom-4 left-1 text-red-500 text-left w-full'>{errorMessage}</p>}
                    </div>
                    <FooterBase />
                </div>
            </div>
        </React.Fragment>
    );
};

export default UpdateProfileInfo;
