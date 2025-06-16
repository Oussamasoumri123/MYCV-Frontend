import React from 'react';

const FooterBase= () => {
  return (
    <div className='flex items-center py-5 mt-auto font-medium gap-x-4 text-xs md:px-2'>
      <p className='text-gray-600 mr-auto'>2024 © Teamwill</p>
      <a className='text-gray-600 hover:underline' href="#">About Teamwill</a>
      <a className='text-gray-600 hidden md:flex hover:underline' href="#">Terms and conditions</a>
      <a className='text-gray-600 hover:underline' href="#">Contact us</a>
    </div>
  );
};

export default FooterBase;