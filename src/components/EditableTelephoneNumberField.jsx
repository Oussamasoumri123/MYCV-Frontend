import React, { useState, useRef, useEffect } from 'react'
import { ReactComponent as EditIcon } from "./../assets/SVGs/pencil.svg";
import { ReactComponent as CheckIcon } from "./../assets/SVGs/check.svg"
import Loader from './Loader/Loader';
import { useRequest } from '../hooks/useRequest';
import { authActions } from '../Redux/authReducer';
import { useDispatch, useSelector } from 'react-redux';

const EditableField = ({ country, initialValue }) => {
  const [value, setValue] = useState(initialValue);
  const [eventType, setEventType] = useState("disabled");
  const [isValid, setIsValid] = useState(true)
  const [selectedCountry, setSelectedCountry] = useState(country)
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const telRegex = /^\d+$/
  const handleInputChange = (e) => {
    setValue(e.target.value);
  };

  const { doRequest: updateTelNumber } = useRequest({
    url: `/user/${user._id}`,
    method: "put",
    onError: (error) => {
      console.log(error)
    },
  })
  const handleUpdateTelNumber = async () => {
    await updateTelNumber({ telephone: value, pays: selectedCountry })
    // ? update tel in user store 
    dispatch(authActions.updateuser({ type: "telephone", value: value }))
    dispatch(authActions.updateuser({ type: "pays", value: selectedCountry }))
  }
  const handleSave = async (event) => {
    event.preventDefault()
    if (isValid) {
      setEventType("loading")
      await handleUpdateTelNumber()
      setEventType("disabled");
    }
  };

  const inputRef = useRef(null)
  const selectRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (eventType === "editing")
      if (inputRef.current && telRegex) {
        if (!telRegex.test(value)) {
          inputRef.current.style.borderColor = "red"
          selectRef.current.style.borderColor = "red"
          setIsValid(false)
        } else {
          inputRef.current.style.borderColor = "rgb(16 185 129)"
          selectRef.current.style.borderColor = "rgb(16 185 129)"
          setIsValid(true)
        }
      }
  }, [inputRef.current, value])

  useEffect(() => {
    const resetOldValue = (clickEvent) => {
      if (!containerRef.current.contains(clickEvent.target)) {
        inputRef.current.value = initialValue
        selectRef.current.value = country
        setEventType("disabled");
        setIsValid(true)
        document.removeEventListener("mousedown", resetOldValue)
      }
    }
    if (inputRef.current) {
      if (eventType === "disabled") inputRef.current.style.borderColor = "transparent"
      else if (eventType === "editing") {
        inputRef.current.style.borderColor = "rgb(212 212 212)"
        selectRef.current.style.borderColor = "rgb(212 212 212)"
        inputRef.current.focus()
        document.addEventListener("mousedown", resetOldValue)
      }
    }
    return () => {
      document.removeEventListener("mousedown", resetOldValue)
    }
  }, [eventType, initialValue])
  const handleChangeCountry = (event) => {
    setSelectedCountry(event.target.value)
  }
  return (
    <form ref={containerRef} className={`flex items-center relative flex-1`}>
      <div className='flex-1 flex'>
        <select defaultValue={country} disabled={eventType === "disabled"} ref={selectRef} onChange={handleChangeCountry} className='font-semibold h-auto w-16 text-center outline-none rounded-l-md border-neutral-300 enabled:border disabled:appearance-none text-neutral-600 disabled:opacity-100 md:text-lg break-words'>
          <option value="FR">+33</option>
          <option value="TN">+216</option>
        </select>
        <input
          ref={inputRef}
          type="tel"
          defaultValue={initialValue}
          onChange={handleInputChange}
          className="flex-1 font-semibold bg-transparent rounded-r-md border px-2 text-neutral-600 border-l-0 md:text-lg border-neutral-300 outline-none"
          disabled={eventType === "disabled"}
        />
      </div>
      {(eventType === "editing" && isValid) && <button type="submit" className='right-2 absolute'><CheckIcon onClick={handleSave} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
      {(eventType === "disabled") && <button type="button" className='right-2 absolute'><EditIcon onClick={() => setEventType("editing")} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
      {(eventType === "loading") && <button type="button" className='absolute right-2'><Loader size="15px" border="2px" color="#93a84c" /></button>}
      {(!isValid && eventType === "editing") && <p className='text-xs absolute -bottom-4 left-1 text-red-500 text-left w-full'>Numéro téléphone invalide</p>}
    </form>
  )
}

export default EditableField