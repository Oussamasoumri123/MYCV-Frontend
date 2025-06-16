import React from "react";

import { useParams } from "react-router-dom";
import axios from "../httpCommon";
import { ReactComponent as SuccessIcon } from "../assets/SVGs/check.svg"
import { Link } from "react-router-dom"
import TextData from "../static/fr.json"
import { useRequest } from "../hooks/useRequest";
import FooterBase from "../components/FooterBase";

export default function ActivationPage() {


   const { activationCode } = useParams()
   // const { doRequest : verifyRequest, errors : verifyErrors, isLoading : isLoadingVerify  } = useRequest({
   //   url: `/user/verifyuer/${activationCode}`,
   //   method: 'post',
   //   withCredentials: true,
   //   onSuccess: (loginResponse) => {
   //     if (loginResponse.msg === "success!") {
   //       history("/");
   //       window.location.reload(false);
   //     } else {
   //      
   // }

   axios
      .post(`/user/verifyuer/${activationCode}`)





   return (
      <>
         <div style={{ minHeight: window.innerHeight - 156 }} className="flex items-center justify-center">
            <div className="mx-auto py-20 my-auto w-10/12 md:w-8/12 lg:w-1/2 rounded-lg flex flex-col bg-white space-y-5 items-center justify-center">
               <div className="mx-auto w-fit bg-[#93a84c32] rounded-full p-5">
                  <div className="flex items-center justify-center rounded-lg w-fit p-1.5 bg-greenTW">
                     <SuccessIcon className="fill-white [aspect-ratio:1] w-[35px]" />
                  </div>
               </div>
               <p className="text-lg text-semibold w-10/12 text-center">{TextData.activiationPage.message} <Link className="hover:underline whitespace-nowrap decoration-greenTW text-greenTW" to="/auth/Signin">{TextData.activiationPage.loginBtn}</Link></p>
            </div>
         </div>
         <FooterBase />
      </>
   )

}













