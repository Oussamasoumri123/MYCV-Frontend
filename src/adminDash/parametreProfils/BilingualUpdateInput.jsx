import React, { useEffect } from 'react'
import { useState } from 'react'
import { ReactComponent as DeleteIcon } from "../../assets/SVGs/delete.svg"
import { ReactComponent as EditIcon } from "../../assets/SVGs/edit.svg"
import { X, Check } from "lucide-react";

// todo: pass onChange callback in consumer component inside a 'useCallback'
const BilingualUpdateInput = ({ name, onEdit, onDelete, _id, defaultValues }) => {

    

    const [frText, setFrText] = useState(defaultValues.fr)
    const [enText, setEnText] = useState(defaultValues.en)
    const [isEditing, setIsEditing] = useState(false)

    useEffect(() => {
        setEnText(defaultValues.en || '')
        setFrText(defaultValues.fr || '')
    }, [defaultValues.en, defaultValues.fr])


    const cancelEdit = () => {
        setIsEditing(false)
        setFrText(defaultValues.fr)
        setEnText(defaultValues.en)
    }
    const submitUpdate = () => {
        onEdit(_id, { en: enText, fr: frText })
        cancelEdit()
    }
    var lang = "fr"
    const disabled = !enText?.length || !frText?.length
    return <div className={`${isEditing ? "font-semibold" : "font-normal"} mx-2 my-1 pr-2 h-7 bg-white flex items-center text-gray-700 overflow-hidden border border-[#CED6B1] rounded-md`}>
        {(!isEditing) && <p className='text-gray-700 text-xs px-1.5 space-x-1.5'>{lang === "fr" ? frText : enText}</p>}
        {(isEditing) && (<div className='flex items-center h-full text-gray-700 px-1.5 space-x-1.5'>
            <img src='/france1.png' className='h-4 w-4' alt='france flag' />
            <input type="text" value={frText} readOnly={!isEditing} placeholder='FR' className='outline-none w-28 flex-1 h-full text-xs' name={`${name}_fr`} onInput={(event) => setFrText(event.currentTarget.value)} />
        </div>)}
        {(isEditing) && <div className='h-full w-px bg-[#CED6B1]'></div>}
        {(isEditing) && (<div className='flex items-center h-full text-gray-700 px-1.5 space-x-1.5'>
            <img src='/united-states.png' className='h-4 w-4' alt='USA flag' />
            <input type="text" value={enText} readOnly={!isEditing} placeholder='ENG' className='outline-none w-28 flex-1 h-full text-xs' name={`${name}_en`} onInput={(event) => setEnText(event.currentTarget.value)} />
        </div>)}
        {
            isEditing ? (<>
                <button disabled={disabled}><Check size={16} className={`mr-0 ml-2 text-greenTW ${!disabled ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`} onClick={submitUpdate} /></button>
                <X size={16} className="mr-0 ml-2 cursor-pointer text-red-500" onClick={cancelEdit} />
            </>) : (<>
                <EditIcon className='cursor-pointer' onClick={() => setIsEditing(true)} />
                <DeleteIcon className='ml-2 cursor-pointer' onClick={() => onDelete(_id)} />
            </>)
        }
    </div>
}

export default BilingualUpdateInput