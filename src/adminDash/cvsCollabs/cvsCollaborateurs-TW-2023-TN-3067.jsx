import React from 'react';
import { useState, useEffect, useRef } from 'react';
import Loader2 from '../shared/Loader2';
import ProfilePopup from '../profileDetails/ProfilePopup'
import { ChevronDown, HardDriveUpload, Archive, Filter, LifeBuoy, Check, FileArchive, FileDown, BellRing, Eraser, ScanEye, SearchIcon } from "lucide-react";
import { useRequest } from "../../hooks/useRequest";
import '../shared/DashStyle.css';
import '../shared/scrollBar.css';
import Swal from 'sweetalert2'
import FiltersList from './FiltersList';
import CreateFilter from './CreateFilter';
import CreateEquipe from './CreateEquipe';
import EquipesEnregistrer from './EquipesEnregistrer';
import ProfilsArchiver from './ProfilsArchiver'
import { useNavigate } from 'react-router-dom';
import Select from "react-select";
import { ReactComponent as ResetIcon } from '../../assets/SVGs/reset.svg';
import { ReactComponent as AddIcon } from '../../assets/SVGs/add.svg';
import { ReactComponent as FilterIcon} from '../../assets/SVGs/filter.svg'
import { ReactComponent as SaveIcon} from '../../assets/SVGs/save.svg'
import { ReactComponent as UpdateIcon} from '../../assets/SVGs/update.svg'
import { ReactComponent as ArchiveIcon} from '../../assets/SVGs/archive.svg'
import { ReactComponent as ExistingCollectionIcon} from '../../assets/SVGs/existing_collection.svg'
import { ReactComponent as NewCollectionIcon} from '../../assets/SVGs/new_collection.svg'
import { ReactComponent as ArchiveRedIcon} from '../../assets/SVGs/archive-red.svg'
import { ReactComponent as BellRingIcon} from '../../assets/SVGs/bell-ring.svg'
import { ReactComponent as VisualizeIcon} from '../../assets/SVGs/visualize.svg'
import { ReactComponent as ArrowLeftIcon} from '../../assets/SVGs/chevron-left.svg'
import { ReactComponent as ArrowRightIcon} from '../../assets/SVGs/chevron-right.svg'
import axios from "../../httpCommon";













const CvsCollabs = () => {
    const [isLoadingGrade, setIsLoadingGrade] = useState(false)
    const [isLoadingFilter, setIsLoadingFilter] = useState(false)
    const [isLoadingPoste, setIsLoadingPoste] = useState(false)
    const [isLoadingCollection, setIsLoadingCollection] = useState(false)
    const [numberOfProfiles, setNumberOfProfiles] = useState(null)
    const [listOfProfiles, setListOfProfiles] = useState([])
    const [offset, setOffset] = useState(0)
    const [posteFilter, setPosteFilter] = useState([])
    const [gradeFilter, setGradeFilter] = useState([])
    const [competenceFilter, setCompetenceFilter] = useState([])
    const [expertisesLogicielleFilter, setExpertisesLogicielleFilter] = useState([])
    const [expertisesTechniqueFilter, setExpertisesTechniqueFilter] = useState([])
    const [expertisesMetierFilter, setExpertisesMetierFilter] = useState([])
    const [selectedProfile, setSelectedProfile] = useState(null)
    const [selectedProfileToDownload, setSelectedProfileToDownload] = useState(null)
    const [listOfFilters, setListeOfFilters] = useState([])
    const [isOpenFilterList, setIsOpenFilterList] = useState(false)
    const [isOpenCreateFilter, setIsOpenCreateFilter] = useState(false)
    const [isOpenCreateEquipe, setIsOpenCreateEquipe] = useState(false)
    const [isOpenEquipesEnregistrer, setIsOpenEquipesEnregistrer] = useState(false)
    const [isOpenProfilsArchiver, setIsOpenProfilsArchiver] = useState(false)

    //Ref
    const inputSearchRef = useRef(null)
    const recentFilterRef = useRef(null)
  
  
    


  const [ShowGrade, setshowGrade] = useState(false);
  const [ShowPoste, setshowPoste] = useState(false);
  const [ShowCompetences, setShowCompetences] = useState(false);
  const [ShowExpTechniques, setshowExpTechnique] = useState(false);
  const [ShowExpLogicielles, setshowExpLogicielles] = useState(false);
  const [ShowExpMetiers, setshowExpMetiers] = useState(false);

  // --> This counters are used to count the number of option selected in each specific item
  const [GradeCounter, setGradeCounter] = useState(0);
  const [PosteCounter, setPosteCounter] = useState(0);
  const [CompetencesCounter, setCompetencesCounter] = useState(0);
  const [ExpTechniquesCounter, setExpTechniquesCounter] = useState(0);
  const [ExpLogiciellesCounter, setExpLogicielleCounter] = useState(0);
  const [ExpMetiersCounter, setExpMetiersCounter] = useState(0);
  const [filterBody, setFilterBody] = useState({
    grade: [], poste: '',
    competences: [],
    expMetiers: [],
    expLogicielles: [],
    expTechniques: [],
    search: '',
    active: true
  })
  const fetchData = async () => {
    try {
      const response = await axios.post('/filter/apply', { ...filterBody, offset: offset ? offset : 0 });
      if (response.status === 200) {
        const profils = response.data.profiles.map((element) => ({ label: element, value: element }));
        //setFilteredProfilesApp(profils);

        setListOfProfiles(profils);
        setNumberOfProfiles(response.data.countDocs)
      } else {
        setListOfProfiles([])
        setNumberOfProfiles(0)
      }
    }
    catch (err) {
      console.error('Error:', err);
      alert("Aucun profil avec les filtres indiqué");
    }
  };
  useEffect(() => {
    fetchData();
  }, [filterBody, offset]);

  //get list of postes 
  useEffect(() => {
    setIsLoadingPoste(true)
    const getAllPostes = async () => {
      try {
        const response = await axios.get('/poste/getAllPostes')
        if (response.status === 200) {
          setPosteFilter(() => {
            const returnedData = response.data.postes.map((element) => {
              return { ...element, value: element.posteName, label: element.posteName }
            })
            return returnedData
          })
          setIsLoadingPoste(false)
        } else if (response.status === 204) {
          setIsLoadingPoste(false)
          //empty database -- there is no postes in database
        }
      } catch (err) {
        setIsLoadingPoste(false)
        alert("Internal Server error")
      }
    }
    getAllPostes()
  }, [])

  //get list of Grade 
  useEffect(() => {
    setIsLoadingGrade(true)
    const getAllGrades = async () => {
      try {
        const response = await axios.get('/grade/getAllGrades')
        if (response.status === 200) {
          setGradeFilter(() => {
            const returnedData = response.data.message.map((element) => {
              return { ...element, value: element._id, label: element.gradeName }
            })
            return returnedData
          })
          setIsLoadingGrade(false)
        } else if (response.status === 204) {
          setIsLoadingGrade(false)
          //empty database -- there is no grade in database
        }
      } catch (err) {
        setIsLoadingGrade(false)
        alert("Internal Server error related to grade")
      }
    }
    getAllGrades()
  }, [])


  // do request to download cv in pdf
  //eslint-disable-next-line
  const { doRequest: downloadPdfRequest, errors: fetchPdfErrors } = useRequest({
    url: `http://localhost:443/api/pdfs/${selectedProfileToDownload?.email}`,
    method: 'get',
    onSuccess: (data) => {
      const myPdfUrl = URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = myPdfUrl;
      link.download = `Teamwill CV - ${selectedProfileToDownload?.nom}_${selectedProfileToDownload?.prenom}.pdf`;

      // Trigger a click event on the link
      link.click();

      // Clean up the object URL
      URL.revokeObjectURL(myPdfUrl);
    },
    onError: (error) => {
      console.error('Error while downloading:', error);
    },
  });

  // watcher to detect the download event 
  useEffect(() => {
    const fetchPdf = async () => {
      // Call the doRequest function to fetch the PDF
      await downloadPdfRequest({
        responseType: 'blob',
      });
    };
    if (selectedProfileToDownload) {
      fetchPdf()
    }
    //eslint-disable-next-line
  }, [selectedProfileToDownload])

  // function that formats the filter in form to be used into 'react select'
  const formatFilter = (data, dataType) => {
    var returnedData
    if (dataType === "expertise") {
      returnedData = data?.map((element) => {
        return { value: element._id, label: element.expertiseName }
      })
    } else {
      returnedData = data?.map((element) => {
        return { value: element._id, label: element.competenceName }

      })
    }
    return returnedData
  }

  // return number of max pages can be consulted

  const handlePageChange = (pageIndex) => {
    setOffset(pageIndex);
  };

  const calculMaxPages = (numberElements) => {
    return Math.ceil(numberElements / 20);
  };
  // handle the navigation between data 'pagination'
  const handleNextPage = (action) => {
    if (action === "minus") {
      setOffset(offset - 1)
    } else {
      setOffset(offset + 1)
    }
  }

  //Styling the Recent Filter <Select />
  const colourStyles = {
    control: styles => ({ ...styles, borderColor: "#58AA0B", backgroundColor: 'white' }),
    option: (styles, { data, isDisabled, isFocused, isSelected }) => {
      return {
        ...styles
      };
    },
  };

  // hover handling  :: 
  const [hoveredRowIndex, setHoveredRowIndex] = useState([]);

  const handleMouseEnter = (index) => {
    setHoveredRowIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredRowIndex([]);
  };
  // checkbox :: 
  const [checkedRows, setCheckedRows] = useState([]);

  const handleRowClick = (rowId) => {
    if (checkedRows.includes(rowId)) {
      setCheckedRows(checkedRows.filter(id => id !== rowId));
      setIsAllChecked(false); // Décoche la case "Check All"
    } else {
      setCheckedRows([...checkedRows, rowId]);
    }
  };

  const isChecked = (rowId) => {
    return checkedRows.includes(rowId);
  };
  // check all boxes
  const [isAllChecked, setIsAllChecked] = useState(false);
  const handleCheckAllClick = () => {
    if (!isAllChecked) {
      const allRowIds = listOfProfiles.map(profile => profile?.value?._id);
      setCheckedRows(allRowIds);
    } else {
      setCheckedRows([]);
    }
    setIsAllChecked(!isAllChecked);
  };
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDoubleDropdownOpen, setIsDoubleDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    // Fonction de gestion de clic en dehors du menu
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {

        setIsDropdownOpen(false);
        setIsDoubleDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // --> This function is used to Open / Close collapse 
  const handleOpenClose = () => {
    setIsDropdownOpen(!isDropdownOpen)
    setIsDoubleDropdownOpen(false);
  }

  // Add to an existing collection workk 
  const [listOfCollections, setListeOfCollections] = useState([])

  // --> This function is used to get all collections
  const getAllCollections = async () => {
    try {
      setIsLoadingCollection(true)
      const responsec = await axios.get("/collection/getallcollections")
      if (responsec.status === 200) {
        const collections = responsec.data.collections.map((element) => { return { label: element.collectionName, value: element } })

        setListeOfCollections(collections)
        setIsLoadingCollection(false)

      } else if (responsec.status === 204) {
        setIsLoadingCollection(false)
        // There is no collection
      }
    } catch (err) {
      setIsLoadingCollection(false)
      alert("Internal Server error ...")
    }
  }

  // --> When start call getallcollection function
  useEffect(() => {
    getAllCollections()
  }, [])

  const handleFormSubmit = (event) => {
    event.preventDefault();
    setFilterBody({
      ...filterBody,
      search: event.target.value
    });
  };
  const handleFilter_Item_Option_Change = (option, item) => {
    setOffset(0)
    if (item === "grade") {
        if(!Array.isArray(filterBody.grade)){
          filterBody.grade = []
        }
        setFilterBody({...filterBody, grade: [...option]})
    }
    else if (item === "poste") {
      if (option) {
        // const consernedPoste = posteFilter?.find( (element) => element._id === changedTarget._id)
        // setFilter( () => ({poste: changedTarget?.value, expertiseTechnique: [], expertiseLogicielle: [], expertiseMetier: [], competence:[], recent: false}))
        setFilterBody({ ...filterBody, poste: option.posteName, competences: [], expMetiers: [], expLogicielles: [], expTechniques: [], });
        setCompetenceFilter(formatFilter(option?.competences, "competence"))
        setExpertisesLogicielleFilter(formatFilter(option?.expertisesLogicielles, "expertise"))
        setExpertisesTechniqueFilter(formatFilter(option?.expertisesTechniques, "expertise"))
        setExpertisesMetierFilter(formatFilter(option?.expertisesMetiers, "expertise"))
      } else {
        setFilterBody({ ...filterBody, poste: '', competences: [], expMetiers: [], expLogicielles: [], expTechniques: [] });
        setExpertisesLogicielleFilter([])
        setExpertisesTechniqueFilter([])
        setExpertisesMetierFilter([])
        setCompetenceFilter([])
        setPosteCounter(0)
        setCompetencesCounter(0)
        setExpLogicielleCounter(0)
        setExpTechniquesCounter(0)
        setExpMetiersCounter(0)
        setGradeCounter(0)
      }
    } else if (item === "competence") {
      if (!Array.isArray(filterBody.competences)) {
        filterBody.competences = [];
      }
      setFilterBody({ ...filterBody, competences: [...option] });
    } else if (item === "technique") {
      if (!Array.isArray(filterBody.expTechniques)) {
        filterBody.expTechniques = [];
      }
      setFilterBody({ ...filterBody, expTechniques: [...option] });
    } else if (item === "metier") {
      if (!Array.isArray(filterBody.expMetiers)) {
        filterBody.expMetiers = [];
      }
      setFilterBody({ ...filterBody, expMetiers: [...option] });
    } else if (item === "logicielle") {
      if (!Array.isArray(filterBody.expLogicielles)) {
        filterBody.expLogicielles = [];
      }
      setFilterBody({ ...filterBody, expLogicielles: [...option] });
    }
  }

  // --> This functions are used to Open / Close the dropdown list of each specific item 
  // -- item 1 : Grade -- 
  const openCloseGradeOptions = () => {
    setshowGrade((cuur) => !cuur);
  }
  // -- item 2 : Poste -- 
  const openClosePosteOptions = () => {
    setshowPoste((cuur) => !cuur);
  }
  // -- item 3 : Competences -- 
  const openCloseCompetencesOptions = () => {
    setShowCompetences((cuur) => !cuur);
  }
  // -- item 4 :  ExpTechnique  -- 
  const openCloseExpTechniquesOptions = () => {
    setshowExpTechnique((cuur) => !cuur);
  }
  // -- item 5 : ExpLogicielle -- 
  const openCloseExpLogiciellesOptions = () => {
    setshowExpLogicielles((cuur) => !cuur);
  }
  // -- item 6 : ExpMetier -- 
  const openCloseExpMetiersOptions = () => {
    setshowExpMetiers((cuur) => !cuur);
  }

  // --> This functions are used to handle the click on an option in a specific list related to an item. 
  // -- item 1 : Grade -- 

  const handleOnClickItem_Grade = (element) => {
    if (element.length === 0) {
      setFilterBody({ ...filterBody, grade: [] });
    }else{
      handleFilter_Item_Option_Change(element, "grade")        
    }
  };

  // -- item 2 : Poste -- 
  const handleOnClickItem_Poste = (element) => {
    if(!element){
      handleFilter_Item_Option_Change('', "poste")
    }else{
      if (element.posteName == filterBody.poste) {
        handleFilter_Item_Option_Change('', "poste")
      } else {
        setPosteCounter(1);
        setCompetencesCounter(0);
        setExpLogicielleCounter(0);
        setExpMetiersCounter(0);
        setExpTechniquesCounter(0);
        handleFilter_Item_Option_Change(element, "poste")
      }
    };
    }
    
  const itemExistsInListwithlabel = (label, list) => {
    return list.includes(label);
  };

  // -- item 3 : Competences -- 
  const handleOnClickItem_Competences = (element) => {
    if(element.length === 0){
      setFilterBody({ ...filterBody, competences: [] });
    }else{
      handleFilter_Item_Option_Change(element, "competence")        
    }
  };

  // -- item 4  : ExpTechniques -- 
  const handleOnClickItem_ExpTechniques = (element) => {
    if(element.length === 0){
      setFilterBody({ ...filterBody, expTechniques: [] });
    }else{
      handleFilter_Item_Option_Change(element, "technique")        
    }
  };
  // -- item 5 : ExpLogicielles --  
  const handleOnClickItem_ExpLogicielles = (element) => {
    if(element.length === 0){
      setFilterBody({ ...filterBody, expLogicielles: [] });
    }else{
      handleFilter_Item_Option_Change(element, "logicielle")        
    }
  };
  // -- item 6 : ExpMetiers --
  const handleOnClickItem_ExpMetiers = (element) => {
    if(element.length === 0){
      setFilterBody({ ...filterBody, expMetiers: [] });
    }else{
      handleFilter_Item_Option_Change(element, "metier")        
    }
  };

  // --> This boolean is used to show / hide the reset button
  const [reset, setReset] = useState(false);

  // --> This function is used to reset all filter items's options
  const resetFilters = () => {
    setFilterBody({ grade: [], poste: '', competences: [], expMetiers: [], expLogicielles: [], expTechniques: [], search: '' })
    setCompetenceFilter([])
    setExpertisesLogicielleFilter([])
    setExpertisesTechniqueFilter([])
    setExpertisesMetierFilter([])
    setReset(!reset);
    setShowCompetences(false);
    setshowGrade(false);
    setshowPoste(false);
    setshowExpLogicielles(false);
    setshowExpMetiers(false);
    setshowExpTechnique(false);
  };


  // --> This fuction is used to test if a list contains an iten : used in multiple other functions above
  function itemExistsInList(item, list) {
    if (!list) {
      return false;
    } else {
      return list.some(listItem => listItem.value === item.value); // Comparaison basée sur les labels
    }
  }

  function itemExistsInListGrade(item, list) {
    if (list === null) {
      return false;
    } else {
      for (let i = 0; i < list.length; i++) {
        if (list[i]._id == item) {
          return true
        }
      }
      return false
    }
  }
  // pagination 


  // --> This function is used to notify collab to update his profile on click on "Rappeler" button. 
  const handleRappeler = async (email, nom, prenom) => {
    try {
      const prenomCap = prenom.charAt(0).toUpperCase() + prenom.slice(1);
      const nomCap = nom.toUpperCase()
      const result = await Swal.fire({
        html: `<h1 style="font-size: 18px;"> Êtes-vous certain de vouloir notifier <h2 style="color: #93a84c">${prenomCap} ${nomCap}</h2> pour mettre à jour son profil sur MyCV ? </h1> <br/> <br/>`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#93a84c",
        cancelButtonColor: "#5c5c5c",
        customClass: {
          confirmButton: 'swal-button-size',
          cancelButton: 'swal-button-size'
        },
        cancelButtonText: "Non, annuler!",
        confirmButtonText: "Oui, Notifier!"
      });

      if (result.isConfirmed) {
        const response = await axios.post(`/profil/notifyUpdate`, { email, nom, prenom });
        if (response.status === 200) {
          let timerInterval;
          Swal.fire({
            html: '<h1 style="font-size: 18px;"> Notification envoyé !  </h1> ',
            timer: 1200,
            timerProgressBar: true,
            showConfirmButton: false,
            willClose: () => {
              clearInterval(timerInterval);
            },
            icon: "success"
          });
        }
      }
    } catch (err) {
      // Handle errors
      console.error('An error occurred:', err);
      alert("Some error occurred. Please retry!");
    }
  };

  // existing filter modal 
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(null);

  const openModal = () => {
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
  };

  const getCompExpOfPoste = async (poste) => {
    try {
      const responseC = await axios.get(`/poste/getCompetenceByPosteName/${poste}`)
      setCompetenceFilter(formatFilter(responseC.data.message, "competence"))
    }
    catch {

    }
  }

  const getExpTOfPoste = async (poste) => {
    try {
      const responseExpT = await axios.get(`/poste/getExpertiseTechniqueByPosteName/${poste}`)
      setExpertisesTechniqueFilter(formatFilter(responseExpT.data.message, "expertise"))
    }
    catch {
    }
  }

  const getExpMOfPoste = async (poste) => {
    try {
      const responseExpM = await axios.get(`/poste/getExpertiseMetierByPosteName/${poste}`)
      setExpertisesMetierFilter(formatFilter(responseExpM.data.message, "expertise"))
    }
    catch {
    }
  }
  const getExpLOfPoste = async (poste) => {
    try {
      const responseExpL = await axios.get(`/poste/getExpertiseLogicielleByPosteName/${poste}`)
      setExpertisesLogicielleFilter(formatFilter(responseExpL.data.message, "expertise"))
    }
    catch {
    }
  }

  useEffect(() => {
    setGradeCounter(filterBody.grade?.length)
    setPosteCounter(filterBody.poste ? 1 : 0)
    setCompetencesCounter(filterBody.competences?.length);
    setExpLogicielleCounter(filterBody.expLogicielles?.length)
    setExpMetiersCounter(filterBody.expMetiers?.length)
    setExpTechniquesCounter(filterBody.expTechniques?.length)

  }, [filterBody]);

  const handleSelectFilter = (ff) => {
    if(ff.filter.poste){
      const poste = posteFilter.find((element) => element.posteName === ff.filter.poste)
      handleFilter_Item_Option_Change(poste, "poste")
    }
    setFilterBody({
      grade: ff.filter.grade || [],
      poste: ff.filter.poste || '',
      competences: ff.filter.competences || [],
      expMetiers: ff.filter.expMetiers || [],
      expLogicielles: ff.filter.expLogicielles || [],
      expTechniques: ff.filter.expTechniques || [],
      search: ff.filter.search || ''
    });

  };

  const [isNewFilterModalOpen, setIsNewFilterModalOpen] = useState(false);
  const [isNewCollectionModalOpen, setIsNewCollectionModalOpen] = useState(false);

  const getAllFilters = async () => {
    try {
      const response = await axios.get('/api/filter/getAllFilters')
      if (response.status === 200) {
        setListeOfFilters(response.data.filters)
        setIsLoadingFilter(false)
      } else if (response.status === 204) {
        // There is no filter saved in database
      }
    } catch (err) {
      setIsLoadingFilter(false)
      alert("Internal Server error")
    }
  }

  const handleSaveNewFilter = async (filterName) => {
    if (!filterName) {
      Swal.fire({
        html: '<h1 style="font-size: 18px;">Le nom du filtre est vide !</h1>',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
        icon: 'warning'
      });
      return;
    }
    try {
      const response = await axios.post('/filter/create', {
        filterName: filterName,
        filter: filterBody
      });
      if (response.status === 200) {
        Swal.fire({
          html: '<h1 style="font-size: 18px;">Nouveau filtre créé avec succès !</h1>',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false,
          icon: 'success'
        });
        getAllFilters();
      } else {
        Swal.fire({
          html: '<h1 style="font-size: 18px;">Une erreur est survenue lors de la création du filtre.</h1>',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false,
          icon: 'warning'
        });
      }
    } catch (err) {
      if (err.response.status === 409){
        Swal.fire({
          html: '<h1 style="font-size: 18px;">Le nom du filtre est déjà utilisé. Veuillez vous en choisir un autre!</h1>',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false,
          icon: 'warning'
        });
      }else{
        Swal.fire({
          html: '<h1 style="font-size: 18px;">Une erreur est survenue lors de la création du filtre.</h1>',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false,
          icon: 'warning'
        });
      }
    };
  }


  const handleNewCollection = () => {
    if (checkedRows.length === 0) {
      let timerInterval;
      Swal.fire({
        html: '<h1 style="font-size: 18px;">  Aucun profil séléctionné pour créer une collection ! </h1> ',
        timer: 1400,
        timerProgressBar: false,
        showConfirmButton: false,
        willClose: () => {
          clearInterval(timerInterval);
        },
        icon: "error"
      });
    } else {
      setIsNewCollectionModalOpen(true);
    }
  }

  const handleSaveNewCollection = async (collectionName) => {
    if (collectionName) {
      try {
        const response = await axios.post(`/collection/createcollection`, {
          collectionName: collectionName,
          collectionProfils: checkedRows
        });

        if (response.status === 200) {
          getAllCollections();
          let timerInterval;
          Swal.fire({
            html: '<h1 style="font-size: 18px;">Nouvelle collection créée !</h1>',
            timer: 1400,
            timerProgressBar: true,
            showConfirmButton: false,
            icon: "success"
          });
        }
      } catch (err) {
        console.error("Erreur lors de la création de la collection :", err);
        let timerInterval;
        if (err.response && err.response.status === 409) {
          Swal.fire({
            html: '<h1 style="font-size: 18px;">Un autre collection avec ce nom existe déjà !</h1>',
            timer: 1400,
            timerProgressBar: false,
            showConfirmButton: false,
            icon: "error"
          });
        } else {
          Swal.fire({
            html: '<h1 style="font-size: 18px;">La création de la collection a échoué !</h1>',
            timer: 1400,
            timerProgressBar: false,
            showConfirmButton: false,
            icon: "error"
          });
        }
      }

    }
  };
  const history = useNavigate()

  // -->  This function is to handle archive action 
  const handleArchive = async (id, nom, prenom) => {
    try {
      const prenomCap = prenom.charAt(0).toUpperCase() + prenom.slice(1);
      const nomCap = nom.toUpperCase()
      const result = await Swal.fire({
        html: `<h1 style="font-size: 18px;"> Êtes-vous certain de vouloir archiver le profil de <h2 style="color: #93a84c">${prenomCap} ${nomCap}</h2>  ? </h1> <br/> <br/>`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#93a84c",
        cancelButtonColor: "#5c5c5c",
        customClass: {
          confirmButton: 'swal-button-size',
          cancelButton: 'swal-button-size'
        },
        cancelButtonText: "Non, annuler!",
        confirmButtonText: "Oui, Archiver!"
      });

      if (result.isConfirmed) {

        const response = await axios.put(`/profil/${id}/updateUserFlag`);
        if (response.status === 200) {
          setListOfProfiles( (prev) => prev.map( (element) => {
            if(element.value._id === id){
              element.value.user.flag = false
            }
            return element
          }))
          let timerInterval;
          Swal.fire({
            html: `<h1 style="font-size: 18px;"> Le profil de <h2 style="color: #93a84c">${prenomCap} ${nomCap}</h2>  est archivé!</h1> `,
            timer: 1600,
            timerProgressBar: true,
            showConfirmButton: false,
            icon: "success"
          });
        } else {
          let timerInterval;
          Swal.fire({
            html: '<h1 style="font-size: 18px;">  Echec  </h1> ',
            timer: 1000,
            timerProgressBar: true,
            showConfirmButton: false,
            willClose: () => {
              clearInterval(timerInterval);
            },
            icon: "error"
          });
        }
      }
    } catch {

    }
  }


  // ------------------------------   

  const containerRef = useRef();

  const closeAllDropdowns = () => {
    setshowGrade(false);
    setshowPoste(false);
    setshowExpMetiers(false);
    setshowExpLogicielles(false);
    setshowExpTechnique(false);
    setShowCompetences(false);
  };

  // Gestionnaire d'événements pour détecter les clics à l'extérieur des dropdowns
  const handleClickOutside = (event) => {
    if (containerRef.current && !containerRef.current.contains(event.target)) {
      closeAllDropdowns();
    }
  };

  // Ajoutez un écouteur d'événements pour les clics à l'extérieur des dropdowns
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChangePage = (value) => {
    if( value > offset + 1){
      handleNextPage("plus")
    }else{
      handleNextPage("minus")
    }
  }

  const handleOpenCreateFilter = () => {
    setIsOpenCreateFilter(!isOpenCreateFilter)
  }

  const handleOpenFilterList = () => {
    setIsOpenFilterList(!isOpenFilterList)
  }

  const handleIsOpenCreateEquipe = () => {
    setIsOpenCreateEquipe(!isOpenCreateEquipe)
  }

  const handleIsOpenEquipesEnregistrer = () => {
    setIsOpenEquipesEnregistrer(!isOpenEquipesEnregistrer)
  }

  const handleIsOpenProfilsArchiver = () => {
    setIsOpenProfilsArchiver(!isOpenProfilsArchiver)
  }

  const handleSearchCollab = (event) => {
    setFilterBody({
      ...filterBody,
      search: event.target.value
    });
  }

  const isDisabledNewFilterButton = () => {
    return filterBody.search == "" && filterBody.grade.length == 0 && filterBody.poste == "" && filterBody.competences == 0 && filterBody.expLogicielles == 0 && filterBody.expMetiers == 0 && filterBody.expTechniques == 0
  }
    return (
        <div>
            <div className='w-full bg-white flex flex-col justify-center pt-2 p-5 rounded-xl border border-neutral-300 mb-3'>
                {(isOpenFilterList) && <FiltersList handleClosePopup={handleOpenFilterList} onSelectFilter={handleSelectFilter} isOpen={modalIsOpen} />}
                {(isOpenCreateFilter) && <CreateFilter handleClosePopup={handleOpenCreateFilter} isOpen={isOpenCreateFilter} onSaveFilter={handleSaveNewFilter} />}
                {(isOpenCreateEquipe) && <CreateEquipe handleClosePopup={handleIsOpenCreateEquipe} isOpen={isOpenCreateEquipe} onSaveCollection={handleSaveNewCollection} />}
                {(isOpenEquipesEnregistrer) && <EquipesEnregistrer handleClosePopup={handleIsOpenEquipesEnregistrer} isOpen={isOpenEquipesEnregistrer} selectedProfiles={checkedRows} />}
                {(isOpenProfilsArchiver) && <ProfilsArchiver handleClosePopup={handleIsOpenProfilsArchiver} isOpen={isOpenProfilsArchiver} mutateProfils={setListOfProfiles} />}
                <div className='flex justify-between mb-2'>
                  <h2 className='text-lg text-neutral-700 font-medium'>Recherche</h2>
                  <div className='flex items-center justify-center gap-x-2 text-[#208AAE] hover:opacity-70 cursor-pointer' onClick={handleOpenFilterList}>
                    <FilterIcon />
                    <p className='text-sm'>Filters Enregistrer</p>
                  </div>
                </div>
                <div className='flex my-2 flex-wrap w-full items-center gap-3'>
                    <div className='flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]'>
                        <label htmlFor="role" className='text-neutral-600 text-sm'>Nom</label>
                        <input type="text" onChange={handleSearchCollab} value={ (filterBody.search && filterBody.search != "") ? filterBody.search : "" } name="zone" id="zone" className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 border-neutral-300 outline-none" />
                    </div>
                    <div className='flex flex-col gap-y-2 w-auto flex-wrap min-w-[150px] md:min-w-[200px] lg:min-w-[260px]'>
                        <label className='text-neutral-600 text-sm'>Grades</label>
                        <Select
                            isDisabled={gradeFilter.length === 0}
                            placeholder=""
                            isSearchable={true}
                            isClearable={true} // Add this line to enable the clearable feature
                            value={(filterBody.grade && filterBody.grade.length > 0) ? filterBody.grade.map((element) => ({ value: element.value, label: element.label })) : ""}
                            isMulti
                            options={gradeFilter}
                            onChange={(e) => {handleOnClickItem_Grade(e)}}
                            name="grade"
                            styles={
                                {
                                    menu: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    menuList: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    control: (provided, state) => ({
                                        ...provided,
                                        borderColor: state.isFocused ? '#93a84c' : 'rgb(212 212 212)',
                                        borderWidth: "1px",
                                        boxShadow: 'none',
                                        borderRadius: "0.375rem",
                                        minHeight: "2.5rem",
                                    }),
                                    option: (provided, state) => ({
                                      ...provided,
                                      backgroundColor: state.isFocused ? '#d9e1b5' : 'white',
                                      color: state.isSelected ? '#a8a8a8' : 'black', // Set text color for selected option in the dropdown
                                      '&:hover': {
                                          backgroundColor: '#d9e1b5', // Tailwind's blue-200
                                      },
                                  }),
                                }
                            }
                        />
                    </div>
                    <div className='flex flex-col gap-y-2 w-auto flex-wrap min-w-[150px] md:min-w-[200px] lg:min-w-[260px]'>
                        <label className='text-neutral-600 text-sm'>Postes</label>
                        <Select
                            isDisabled={posteFilter.length === 0}
                            placeholder=""
                            isSearchable={true}
                            value={{value: filterBody.poste, label: filterBody.poste}}
                            name="poste"
                            onChange={(e) => {handleOnClickItem_Poste(e)}}
                            options={posteFilter}
                            isClearable={ (filterBody.poste) ? true : false}
                            styles={
                                {
                                    menu: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    menuList: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    control: (provided, state) => ({
                                        ...provided,
                                        borderColor: state.isFocused ? '#93a84c' : 'rgb(212 212 212)',
                                        borderWidth: "1px",
                                        boxShadow: 'none',
                                        borderRadius: "0.375rem",
                                        minHeight: "2.5rem",
                                    }),
                                    option: (provided, state) => ({
                                        ...provided,
                                        backgroundColor: state.isFocused ? '#d9e1b5' : 'white',
                                        color: state.isSelected ? '#a8a8a8' : 'black', // Set text color for selected option in the dropdown
                                        '&:hover': {
                                            backgroundColor: '#d9e1b5', // Tailwind's blue-200
                                        },
                                    }),
                                }
                            }
                        />
                    </div>
                    <div className='flex flex-col gap-y-2 w-auto flex-wrap min-w-[150px] md:min-w-[200px] lg:min-w-[260px]'>
                        <label className='text-neutral-600 text-sm'>Compétences</label>
                        <Select
                            isDisabled={competenceFilter.length === 0}
                            placeholder=""
                            isSearchable={true}
                            isMulti
                            value={(filterBody.competences && filterBody.competences.length > 0) ? filterBody.competences.map((element) => ({ value: element.value, label: element.label })) : ""}
                            name="competences"
                            onChange={(e) => {handleOnClickItem_Competences(e)}}
                            options={competenceFilter}
                            isClearable={true}
                            styles={
                                {
                                    menu: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    menuList: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    control: (provided, state) => ({
                                        ...provided,
                                        borderColor: state.isFocused ? '#93a84c' : 'rgb(212 212 212)',
                                        borderWidth: "1px",
                                        boxShadow: 'none',
                                        borderRadius: "0.375rem",
                                        minHeight: "2.5rem",
                                    }),
                                    option: (provided, state) => ({
                                      ...provided,
                                      backgroundColor: state.isFocused ? '#d9e1b5' : 'white',
                                      color: state.isSelected ? '#a8a8a8' : 'black', // Set text color for selected option in the dropdown
                                      '&:hover': {
                                          backgroundColor: '#d9e1b5', // Tailwind's blue-200
                                      },
                                  }),
                                }
                            }
                        />
                    </div>
                    <div className='flex flex-col gap-y-2 w-auto flex-wrap min-w-[150px] md:min-w-[200px] lg:min-w-[260px]'>
                        <label className='text-neutral-600 text-sm'>Expertises techniques</label>
                        <Select
                            isDisabled={expertisesTechniqueFilter.length === 0}
                            placeholder=""
                            isSearchable={true}
                            isMulti
                            value={ (filterBody.expTechniques && filterBody.expTechniques.length > 0) ? filterBody.expTechniques.map((element) => ({ value: element.value, label: element.label })) : ""}
                            name="etages"
                            onChange={(e) => { handleOnClickItem_ExpTechniques(e) }}
                            options={expertisesTechniqueFilter}
                            styles={
                                {
                                    menu: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    menuList: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    control: (provided, state) => ({
                                        ...provided,
                                        borderColor: state.isFocused ? '#93a84c' : 'rgb(212 212 212)',
                                        borderWidth: "1px",
                                        boxShadow: 'none',
                                        borderRadius: "0.375rem",
                                        minHeight: "2.5rem",
                                    }),
                                    option: (provided, state) => ({
                                      ...provided,
                                      backgroundColor: state.isFocused ? '#d9e1b5' : 'white',
                                      color: state.isSelected ? '#a8a8a8' : 'black', // Set text color for selected option in the dropdown
                                      '&:hover': {
                                          backgroundColor: '#d9e1b5', // Tailwind's blue-200
                                      },
                                  }),
                                }
                            }
                        />
                    </div>
                    <div className='flex flex-col gap-y-2 w-auto flex-wrap min-w-[150px] md:min-w-[200px] lg:min-w-[260px]'>
                        <label className='text-neutral-600 text-sm'>Expertises logicielles</label>
                        <Select
                            isDisabled={expertisesLogicielleFilter.length === 0}
                            placeholder=""
                            isSearchable={true}
                            isMulti
                            value={(filterBody.expLogicielles && filterBody.expLogicielles.length > 0) ? filterBody.expLogicielles.map((element) => ({ value: element.value, label: element.label })) : ""}
                            name="etages"
                            onChange={ (e) => { handleOnClickItem_ExpLogicielles(e) } }
                            options={expertisesLogicielleFilter}
                            styles={
                                {
                                    menu: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    menuList: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    control: (provided, state) => ({
                                        ...provided,
                                        borderColor: state.isFocused ? '#93a84c' : 'rgb(212 212 212)',
                                        borderWidth: "1px",
                                        boxShadow: 'none',
                                        borderRadius: "0.375rem",
                                        minHeight: "2.5rem",
                                    }),
                                    option: (provided, state) => ({
                                      ...provided,
                                      backgroundColor: state.isFocused ? '#d9e1b5' : 'white',
                                      color: state.isSelected ? '#a8a8a8' : 'black', // Set text color for selected option in the dropdown
                                      '&:hover': {
                                          backgroundColor: '#d9e1b5', // Tailwind's blue-200
                                      },
                                  }),
                                }
                            }
                        />
                    </div>
                    <div className='flex flex-col gap-y-2 w-auto flex-wrap min-w-[150px] md:min-w-[200px] lg:min-w-[260px]'>
                        <label className='text-neutral-600 text-sm'>Expertises métiers</label>
                        <Select
                            isDisabled={expertisesMetierFilter.length === 0}
                            placeholder=""
                            isSearchable={true}
                            isMulti
                            value={(filterBody.expMetiers && filterBody.expMetiers.length > 0) ? filterBody.expMetiers.map((element) => ({ value: element.value, label: element.label })) : ""}
                            name="etages"
                            onChange={ (e) => { handleOnClickItem_ExpMetiers(e) }}
                            options={expertisesMetierFilter}
                            styles={
                                {
                                    menu: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    menuList: (provided) => ({
                                        ...provided,
                                        maxHeight: '170px',
                                        overflowY: 'auto'
                                    }),
                                    control: (provided, state) => ({
                                        ...provided,
                                        borderColor: state.isFocused ? '#93a84c' : 'rgb(212 212 212)',
                                        borderWidth: "1px",
                                        boxShadow: 'none',
                                        borderRadius: "0.375rem",
                                        minHeight: "2.5rem",
                                    }),
                                    option: (provided, state) => ({
                                      ...provided,
                                      backgroundColor: state.isFocused ? '#d9e1b5' : 'white',
                                      color: state.isSelected ? '#a8a8a8' : 'black', // Set text color for selected option in the dropdown
                                      '&:hover': {
                                          backgroundColor: '#d9e1b5', // Tailwind's blue-200
                                      },
                                  }),
                                }
                            }
                        />
                    </div>
                </div>
                <div className='flex w-full items-center mt-4 justify-between'>
                  <div className='flex items-center'>
                      <button 
                        onClick={handleOpenCreateFilter} 
                        disabled={ isDisabledNewFilterButton() } 
                        className={` ${ (isDisabledNewFilterButton()) ? 'bg-gray-300 cursor-not-allowed' : 'bg-[#208AAE] hover:opacity-70'} text-sm font-medium rounded-md h-9 px-3 bg-[#208AAE] text-white space-x-1.5 duration-200 delay-75 will-change-transform flex items-center justify-center`}>
                          <SaveIcon className="h-4 w-4" />
                          <p>Enregistrer nouveau filter</p>
                      </button>
                  </div>
                  <div>
                      <button onClick={resetFilters} className="text-sm font-medium rounded-md h-9 px-3 border-2 border-sushi-500 text-sushi-500 space-x-1.5 hover:bg-sushi-100/70 duration-200 delay-75 will-change-transform bg-white flex items-center justify-center">
                          <ResetIcon className="fill-sushi-500 h-6 w-6" />
                          <p>Réinitialiser</p>
                      </button>
                  </div>
                </div>
            </div>
            <div className="w-full bg-white flex flex-col items-center lg:min-h-[50vh] p-5 rounded-xl border border-neutral-300">
                {/* {openCreatePopup && <CreateZone appendZone={setZones} etages={etages} setIsOpen={setOpenCreatePopup} />} */}
                <div className='flex items-start w-full justify-between mb-3'>
                    <h2 className="text-neutral-700 text-lg font-medium tracking-wide">Liste Cvs des collaborateurs</h2>
                    <div className='flex items-center gap-3'>
                      <div onClick={handleIsOpenProfilsArchiver} className='flex items-center justify-center gap-x-2 text-[#208AAE] hover:opacity-70 cursor-pointer'>
                        <ArchiveIcon />
                        <p className='text-sm'>Profils archivés</p>
                      </div>
                      <button onClick={handleIsOpenEquipesEnregistrer} disabled={(checkedRows.length == 0) ? !isAllChecked ? true : false : false} className=" bg-neutral-500 text-sm font-medium rounded-md h-9 px-5 disabled:opacity-60 space-x-2 disabled:cursor-not-allowed enabled:hover:-translate-y-1 duration-200 delay-75 enabled:hover:shadow-lg will-change-transform enabled:hover:shadow-sushi-500/70 bg-sushi-500 text-white flex items-center justify-center">
                          <ExistingCollectionIcon className="fill-black h-4 w-4" />
                          <p>Equipe existante</p>
                      </button>
                      <button onClick={handleIsOpenCreateEquipe} disabled={(checkedRows.length == 0) ? !isAllChecked ? true : false : false} className=" bg-neutral-500 text-sm font-medium rounded-md h-9 px-5 disabled:opacity-60 space-x-2 disabled:cursor-not-allowed enabled:hover:-translate-y-1 duration-200 delay-75 enabled:hover:shadow-lg will-change-transform enabled:hover:shadow-sushi-500/70 bg-sushi-500 text-white flex items-center justify-center">
                          <NewCollectionIcon className="fill-black h-4 w-4" />
                          <p>Nouvelle équipe</p>
                      </button>
                    </div>
                </div>
                <div className="w-full mt-5 overflow-x-auto">
                    <table className="min-w-full bg-white border-collapse border border-white">
                        <tr>
                            <th scope="col" className="py-3.5 px-1 text-xs font-medium text-left text-neural-700 cursor-pointer"
                              onClick={handleCheckAllClick} >
                              <div className="flex items-center gap-x-3">
                                <input type="checkbox"
                                  disabled={listOfProfiles.length === 0}
                                  checked={isAllChecked}
                                  onChange={handleCheckAllClick}
                                  className="text-blue-500 border-gray-300 rounded scale-125" />
                              </div>
                            </th>
                            <th className="py-2 text-left text-neutral-700 border-b border-white">Nom</th>
                            <th className="py-2 text-left text-neutral-700 border-b border-white">Email</th>
                            <th className="py-2 text-left text-neutral-700 border-b border-white">Téléphone</th>
                            <th className="py-2 text-center text-neutral-700 border-b border-white">Grade</th>
                            <th className="py-2 text-center text-neutral-700 border-b border-white">Poste</th>
                            <th className="py-2 text-center text-neutral-700 border-b border-white">Actions</th>
                        </tr>
                        { 
                          (listOfProfiles.length > 0) ? 
                            listOfProfiles.map((profile, index) => 
                              {
                                if(profile.value.user.flag == true) 
                                return(
                                <tr className='even:bg-chicago-100/60' key={index} >
                                  <th className="py-2 text-left text-neutral-700 border-b bg-white">
                                    <div className="inline-flex items-center gap-x-3">
                                        <input
                                          type="checkbox"
                                          checked={isChecked(profile?.value?._id) || isAllChecked}
                                          onChange={() => handleRowClick(profile?.value?._id)}
                                          className="text-blue-500 border-gray-300 rounded scale-125"
                                        />
                                    </div>
                                  </th>
                                  <th className="py-2 text-left text-neutral-700 border-b border-white">
                                    <p className="text-sm font-medium text-gray-800 ">
                                      {(profile?.value?.user?.prenom || '').charAt(0).toUpperCase() + (profile?.value?.user?.prenom || '').slice(1)} {(profile?.value?.user?.nom || '').toUpperCase()}
                                    </p>
                                  </th>
                                  <th className="py-2 text-left text-neutral-700 border-b border-white">
                                    <p className="text-sm font-medium text-gray-800 ">{profile?.value?.user?.email}</p>
                                  </th>
                                  <th className="py-2 text-left text-neutral-700 border-b border-white">
                                    {
                                      (profile?.value?.user?.telephone) ?
                                        <p className="text-sm font-medium text-gray-800 ">{profile?.value?.user?.telephone}</p>

                                        :
                                        <p className='px-2'>  --  </p>

                                    }
                                  </th>
                                  <th className="py-2 text-center text-neutral-700 border-b border-white">
                                    {profile?.value?.grade?.gradeName ? (
                                      <span className="text-sm">{profile?.value?.grade?.gradeName}</span>
                                    ) : (
                                      <p className="px-2"> -- </p>
                                    )}
                                  </th>
                                  <th className="py-2 text-center text-neutral-700 border-b border-white">
                                    {profile?.value?.poste?.posteName ? (
                                      <span className="text-sm">{profile?.value?.poste?.posteName}</span>
                                    ) : (
                                      <p className="px-2"> -- </p>
                                    )}
                                  </th>
                                  <th className="py-2 text-center text-neutral-700 border-b bg-white flex items-center justify-center gap-x-2">
                                      <button className="text-gray-700 text-center transition-colors duration-200 hover:text-greenTW focus:outline-none disabled:cursor-not-allowed">
                                          <VisualizeIcon className={`h-10 w-10 fill-sushi-500 duration-300 hover:opacity-50`} onClick={() => history("/profil/preview", { state: profile })} />
                                      </button>
                                      <button className="disabled:cursor-not-allowed">
                                          <BellRingIcon className={`h-10 w-10 fill-red-500 duration-300 hover:opacity-50`} onClick={() => handleRappeler(profile?.value?.user?.email, profile?.value?.user?.nom, profile?.value?.user?.prenom)}/>
                                      </button>
                                      <button className="disabled:cursor-not-allowed">
                                          <ArchiveRedIcon className={`h-10 w-10 fill-red-500 duration-300 hover:opacity-50`} onClick={() => handleArchive(profile?.value?._id, profile?.value?.user?.nom, profile?.value?.user?.prenom)}/>
                                      </button>
                                  </th>
                                </tr>
                              )} ):
                            <></>
                        }
                    </table>
                </div>
                <div className='w-full flex min-h-[40px] mt-auto justify-between'>
                    {(numberOfProfiles > 20) && <div className='flex w-fit overflow-hidden ml-auto mt-7 rounded-md divide-x-2 divide-gray-200 border-2 border-gray-200 items-center'>
                        {(offset > 0) && <div onClick={() => { handleNextPage("minus") }} className='flex cursor-pointer hover:bg-neutral-200 duration-150 delay-75 h-8 w-9 items-center justify-center'>
                            <ArrowLeftIcon className="h-7 fill-neutral-400" />
                        </div>}
                        {numberOfProfiles && [...Array(calculMaxPages(numberOfProfiles))].map( (element,index) => {
                            if (index + 1 === offset + 3) return <p key={element} className='h-8 w-9 cursor-pointer duration-150 text-neutral-700 delay-75 font-bold text-sm flex items-center justify-center' >
                                ...
                            </p>
                            else if (offset === index) return <p key={element} className='h-8 w-9 cursor-pointer bg-sushi-500 text-white duration-150 delay-75 font-bold text-sm flex items-center justify-center' >
                                {index + 1}
                            </p>
                            else if (offset < index + 2 && index - offset < 2) return <p onClick={() => { handleChangePage(index+1) }} key={element} className='h-8 w-9 hover:bg-neutral-200 cursor-pointer duration-150 delay-75 font-bold text-neutral-700 text-sm flex items-center justify-center' >
                                {index + 1}
                            </p>
                            else return <></>
                        })}
                        {(offset < calculMaxPages(numberOfProfiles) - 1) && <div onClick={() => { handleNextPage("plus") }} className='flex h-8 w-9 items-center hover:bg-neutral-200 duration-150 delay-75 cursor-pointer justify-center'>
                            <ArrowRightIcon className="h-7 fill-neutral-400" />
                        </div>}
                    </div>}
                </div>
            </div>
        </div>
      )
}

export default CvsCollabs