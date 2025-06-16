/** 
 * @author Raed Bouafif
 * Filter Component
 */

/*IMPORTS*/
import { useState,useEffect } from "react"
import PosteLayout from "./filterOptios/PosteLayout"
import ExpertiseLayout from "./filterOptios/ExpertiseLayout"
import CompetenceLayout from "./filterOptios/CompetenceLayout"
import GradeLayout from "./filterOptios/GradeLayout"
import Loader from "../../shared/Loader"
import axios from "../../../httpCommon";
/*ENDIMPORTS*/




const FilterBox = ({ option, closeCallBack }) => {
    const [ posteList, setPosteList ] = useState([])
    const [ expTechniqueList, setExpTechniqueList ] = useState([])
    const [ expMetierList, setExpMetierList ] = useState([])
    const [ expLogicielleList, setExpLogicielleList ] = useState([])
    const [ competenceList, setCompetenceList ] = useState([])
    const [ gradeList, setGradeList ] = useState([])
    const [ isLoading, setIsLoading ] = useState(true)
    // loading filters according to option passed
    useEffect( () => {
        const getAllRelativeData = async() => {
            try{
                const response = await axios.get("/poste/getAllPosteFilterData")
                setIsLoading(false)
                if(response.status === 200){
                  if(response.data.postes.length > 0 ) setPosteList(response.data.postes)
                  if(response.data.expsTechnique.length > 0 ) setExpTechniqueList(response.data.expsTechnique)
                  if(response.data.expsMetier.length > 0 ) setExpMetierList(response.data.expsMetier)
                  if(response.data.expsLogicielle.length > 0 ) setExpLogicielleList(response.data.expsLogicielle)
                  if(response.data.competences.length > 0 ) setCompetenceList(response.data.competences)
                  if(response.data.grades.length > 0 ) setGradeList(response.data.grades)
                }else if (response.status === 204){
                    alert(`Empty database, Error status ${response.status}`)
                    setPosteList([])
                    setExpTechniqueList([])
                    setExpMetierList([])
                    setExpLogicielleList([])
                    setCompetenceList([])
                    setGradeList([])
                }else{
                    alert(`Error with status ${response.status}`)
                }
            }catch(err){
                setIsLoading(false)
                alert("Server Error")
            }
        }
        getAllRelativeData()
    }, [option])
    if(option === "poste"){
      return(
        <div className="w-full h-full"> 
            <img alt="" src="/close.png" className="w-10 absolute right-2 top-2" onClick={() => { closeCallBack()}} />
            {(!isLoading) ? 
              <PosteLayout 
                postes={posteList}
                postesState= {setPosteList}
                expertisesTechnique={expTechniqueList} 
                expertisesLogicielle={expLogicielleList}
                expertisesMetier={expMetierList}
                competences={competenceList}
              /> 
              : 
              <div className='flex h-full justify-center items-center'><Loader /></div>
            }
        </div>
      )
    }else if (option === "competence"){
      return(
        <div className="w-full"> 
            <img alt="" src="/close.png" className="w-10 absolute right-2 top-2" onClick={() => { closeCallBack()}} />
            {(!isLoading) ?
              <CompetenceLayout competences={competenceList} competencesState={setCompetenceList}/>
              :
                <div className='flex h-full justify-center items-center'><Loader /></div>
            }
        </div>
      )
    }else if (option === "expertise"){
      return(
        <div className="w-full"> 
            <img alt="" src="/close.png" className="w-10 absolute right-2 top-2" onClick={() => { closeCallBack()}} />
            {(!isLoading) ? 
              <ExpertiseLayout 
                expertisesTechnique={expTechniqueList} 
                expsTechniqueState={setExpTechniqueList}
                expertisesLogicielle={expLogicielleList} 
                expsLogicielleState={setExpLogicielleList}
                expertisesMetiers={expMetierList} 
                expsMetierState={setExpMetierList}
              />
              :
              <div className='flex h-full justify-center items-center'><Loader /></div>
          }
        </div>
      )
    }else if (option === "grade"){
      return(
        <div className="w-full"> 
            <img alt="" src="/close.png" className="w-10 absolute right-2 top-2" onClick={() => { closeCallBack()}} />
            {(!isLoading) ?
              <GradeLayout
                grades={gradeList}
                gradeState={setGradeList}
              />
              :
              <div className='flex h-full justify-center items-center'><Loader /></div>
            }
        </div>
      )
    }
}


export default FilterBox