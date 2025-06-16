import React, { memo } from 'react'
import { ReactComponent as ResetIcon } from "./../../assets/SVGs/reset.svg"
import { ReactComponent as SearchIcon } from "./../../assets/SVGs/search.svg"
import Select from "react-select";

const ParametreProfilFilters = memo(function page({ setFilter, filter, initialValue, inPopup }) {
    const handleChangeFilter = (event) => {
        const name = event.target.name
        const value = event.target.value
        setFilter((filter) => ({ ...filter, [name]: value }))
    }
    const handleResetFilters = () => {
        setFilter(initialValue)
    }
    const handleParamNameChange = (option) => {
        setFilter((filter) => ({ ...filter, nom_parametre: option.value }))
    }
    const params = [...Object.keys(initialValue)
        .filter((element) => element !== "nom_parametre")
        .map((element) => ({ label: element, value: element }))]
    params.unshift({ value: "Tous les paramètres", label: "Tous les paramètres" })
    return (
        <div className='w-full bg-white flex flex-col justify-center p-5 rounded-xl border border-neutral-300'>
            {(!inPopup) && <h2 className='text-md text-neutral-700 font-medium w-full text-left'>Recherche</h2>}
            <div className={`${inPopup ? 'xl:grid-cols-5' : ''} my-2 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3`}>
                <div className='flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[400px] min-w-[220px]'>
                    <label className='text-neutral-600 text-sm'>Nom de paramètre</label>
                  <Select
                    placeholder=""
                    isSearchable={true}
                    name="nom_parametre"
                    onChange={handleParamNameChange}
                    options={params}
                    value={{ label: filter.nom_parametre, value: filter.nom_parametre }}
                    className="text-sm"
                    styles={{
                      menu: (provided) => ({
                        ...provided,
                        maxHeight: "170px",
                        overflowY: "auto",
                      }),
                      menuList: (provided) => ({
                        ...provided,
                        maxHeight: "170px",
                        overflowY: "auto",
                      }),
                      control: (provided, state) => ({
                        ...provided,
                        borderColor: state.isFocused ? "#93a84c" : "rgb(212 212 212)",
                        borderWidth: "1px",
                        boxShadow: "none",
                        borderRadius: "0.375rem",
                        minHeight: "2.5rem",
                      }),
                      option: (provided, state) => ({
                        ...provided,
                        backgroundColor: state.isSelected
                          ? "#93a84c" // Background for selected option
                          : state.isFocused
                            ? "#d9e1b5" // Background for focused option
                            : "white", // Default background
                        color: state.isSelected ? "white" : "black", // Text color for selected vs non-selected
                        "&:hover": {
                          backgroundColor: "#d9e1b5", // Hover background
                        },
                      }),
                    }}
                  />

                </div>
                {(!inPopup) && <div className='flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]'>
                    <label htmlFor="grade" className='text-neutral-600 text-sm'>Grade</label>
                    <div className='relative flex items-center'>
                        <input value={filter.grade || ""} onInput={handleChangeFilter} type="text" name="grade" id="grade" className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 text-sm border-neutral-300 outline-none" />
                        <SearchIcon className='absolute right-3' />
                    </div>
                </div>}
                {(!inPopup) && <div className='flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]'>
                    <label htmlFor="metier" className='text-neutral-600 text-sm'>Métier</label>
                    <div className='relative flex items-center'>
                        <input value={filter.metier || ""} onInput={handleChangeFilter} type="text" name="metier" id="metier" className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 text-sm border-neutral-300 outline-none" />
                        <SearchIcon className='absolute right-3' />
                    </div>
                </div>}
                {(!inPopup) && <div className='flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]'>
                    <label htmlFor="poste" className='text-neutral-600 text-sm'>Poste</label>
                    <div className='relative flex items-center'>
                        <SearchIcon className='absolute right-3' />
                        <input value={filter.poste || ""} onInput={handleChangeFilter} type="text" name="poste" id="poste" className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 text-sm border-neutral-300 outline-none" />
                    </div>
                </div>}
                <div className='flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]'>
                    <label htmlFor="competence" className='text-neutral-600 text-sm'>Compétence</label>
                    <div className='relative flex items-center'>
                        <SearchIcon className='absolute right-3' />
                        <input value={filter.competence || ""} onInput={handleChangeFilter} type="text" name="competence" id="competence" className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 text-sm border-neutral-300 outline-none" />
                    </div>
                </div>
                <div className='flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]'>
                    <label htmlFor="expertise_metier" className='text-neutral-600 text-sm'>Expertise métier</label>
                    <div className='relative flex items-center'>
                        <SearchIcon className='absolute right-3' />
                        <input value={filter.expertise_metier || ""} onInput={handleChangeFilter} type="text" name="expertise_metier" id="expertise_metier" className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 text-sm border-neutral-300 outline-none" />
                    </div>
                </div>
                <div className='flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]'>
                    <label htmlFor="expertise_technique" className='text-neutral-600 text-sm'>Expertise technique</label>
                    <div className='relative flex items-center'>
                        <SearchIcon className='absolute right-3' />
                        <input value={filter.expertise_technique || ""} onInput={handleChangeFilter} type="text" name="expertise_technique" id="expertise_technique" className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 text-sm border-neutral-300 outline-none" />
                    </div>
                </div>
                <div className='flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]'>
                    <label htmlFor="expertise_logicielle" className='text-neutral-600 text-sm'>Expertise logicielle</label>
                    <div className='relative flex items-center'>
                        <SearchIcon className='absolute right-3' />
                        <input value={filter.expertise_logicielle || ""} onInput={handleChangeFilter} type="text" name="expertise_logicielle" id="expertise_logicielle" className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 text-sm border-neutral-300 outline-none" />
                    </div>
                </div>
            </div >
            <div className='flex w-full items-center mt-4 justify-end'>
                <button onClick={handleResetFilters} className="text-sm font-medium rounded-md h-9 px-3 border-2 border-sushi-500 text-sushi-500 space-x-1.5 hover:bg-sushi-100/70 duration-200 delay-75 will-change-transform bg-white flex items-center justify-center">
                    <ResetIcon className="fill-sushi-500 h-6 w-6" />
                    <p>Réinitialiser</p>
                </button>
            </div>
        </div >
    )
})
export default ParametreProfilFilters