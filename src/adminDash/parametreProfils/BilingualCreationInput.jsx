import React, { forwardRef, useImperativeHandle } from 'react'
import { useEffect, useState } from 'react'

const BilingualCreationInput = forwardRef(({ defaultValues, name, onChange, onKeyDown }, ref) => {

    const [frText, setFrText] = useState(defaultValues?.fr || "")
    const [enText, setEnText] = useState(defaultValues?.en || "")


    useEffect(() => {
        onChange({ fr: frText, en: enText })
    }, [frText, enText, onChange])

    useImperativeHandle(ref, () => {
        return {
            reset: () => {
                setFrText("")
                setEnText("")
            }
        };
    }, []);


    return (
        <div className='h-9 bg-white flex items-center divide-x divide-[#D9D9D9] grow max-w-[20rem] font-normal text-gray-700 overflow-hidden border border-[#D9D9D9] rounded-md '>
            <div className='flex items-center h-[70%] px-1.5 space-x-1.5'>
                <img src='/france1.png' className='h-4 w-4' alt='france flag' />
                <input onKeyDown={onKeyDown} type="text" value={frText} placeholder='FR' className='outline-none flex-1 h-full text-xs' name={`${name}_fr`} onInput={(event) => setFrText(event.currentTarget.value)} />
            </div>
            <div className='flex items-center h-[70%] px-1.5 space-x-1.5'>
                <img src='/united-states.png' className='h-4 w-4' alt='USA flag' />
                <input onKeyDown={onKeyDown} type="text" value={enText} placeholder='ENG' className='outline-none flex-1 h-full text-xs' name={`${name}_en`} onInput={(event) => setEnText(event.currentTarget.value)} />
            </div>
        </div>
    )

})

export default BilingualCreationInput