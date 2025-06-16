import { ReactComponent as ArrowRightIcon} from "../../assets/SVGs/chevron-right.svg"
import { ReactComponent as ArrowLeftIcon} from "../../assets/SVGs/chevron-left.svg"
import React from "react";

const Pagination = ({paginationData, fetchCollections}) => {
    if (!paginationData) return null;

    return (
        <div className='w-full flex min-h-[40px] mt-7 justify-between'>
            {(paginationData) && <div
                className='flex w-fit overflow-hidden ml-auto mt-7 rounded-md divide-x-2 divide-gray-200 border-2 border-gray-200 items-center'>
                {(paginationData.currentPage > 1) &&
                    <div onClick={() => fetchCollections( paginationData.currentPage - 1)}
                         className='flex cursor-pointer hover:bg-neutral-200 duration-150 delay-75 h-8 w-9 items-center justify-center'>
                        <ArrowLeftIcon className="h-7 fill-neutral-400"/>
                    </div>}
                {paginationData && Array.from({length: paginationData.pagesNumber}, (_, index) => index).map((element, index) => {
                    if (element + 1 === paginationData.currentPage + 3) return <p key={element}
                                                                                  className='h-8 w-9 cursor-pointer duration-150 text-neutral-700 delay-75 font-bold text-sm flex items-center justify-center'>
                        ...
                    </p>
                    else if (paginationData.currentPage === element + 1) return <p key={element}
                                                                                   className='h-8 w-9 cursor-pointer bg-sushi-500 text-white duration-150 delay-75 font-bold text-sm flex items-center justify-center'>
                        {element + 1}
                    </p>
                    else if (paginationData.currentPage < element + 3 && element - paginationData.currentPage < 3) return <p
                        onClick={() => fetchCollections( element + 1)} key={element}
                        className='h-8 w-9 hover:bg-neutral-200 cursor-pointer duration-150 delay-75 font-bold text-neutral-700 text-sm flex items-center justify-center'>
                        {element + 1}
                    </p>
                    else return <></>
                })}
                {(paginationData.currentPage !== paginationData.pagesNumber) &&
                    <div onClick={() => fetchCollections( paginationData.currentPage + 1)}
                         className='flex h-8 w-9 items-center hover:bg-neutral-200 duration-150 delay-75 cursor-pointer justify-center'>
                        <ArrowRightIcon className="h-7 fill-neutral-400"/>
                    </div>}
            </div>}
        </div>
    );
};

export default Pagination;