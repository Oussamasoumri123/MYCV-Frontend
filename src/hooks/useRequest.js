import axios from '../httpCommon';
import { useState } from 'react';

/**
 * @author Oussama EL BENNEY
 * use request hook to make requests reusable, to handle errors and loading state
 */
export const useRequest = ({
  url, method, body = {}, headers = {},
  onSuccess = (data) => { },
  onError = (error) => { },
  onSettled = () => { } }) => {
  const [errors, setErrors] = useState(null);
  const [isLoading, setIsLoading] = useState(false)


  const doRequest = async (props = body) => {
    try {
      setErrors(null);
      setIsLoading(true)
      const response = await axios[method](url, props, { withCredentials: true, ...headers });
      // onSuccess is called only if the request is successful
      onSuccess(response.data);
      return response.data;
    } catch (err) {
      // onError is called only if the request fails

      const error = (
        <div role="alert" className="rounded border-s-4 border-red-500 bg-red-50 p-4 my-4">
          <strong className="block font-medium text-red-800">Ooops....</strong>
          <ul className="mt-2 text-sm text-red-700">
            {(err?.response?.data && err?.response?.data?.errors && err.response?.data?.errors?.length) && err?.response?.data?.errors?.map((err) => (
              <li key={err.message}>{err.message}</li>
            ))}
          </ul>
        </div>
      );
      setErrors(error);

      onError(err)
    } finally {
      setIsLoading(false);
      // onSettled is called in any case (success or error) after the request is done
      onSettled();
    }
  }

  return { doRequest, errors, isLoading }
};