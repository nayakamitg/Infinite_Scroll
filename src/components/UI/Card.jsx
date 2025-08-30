import React from 'react';

const Card = ({
    author,
    first_publish_year,
    title
}) => {
  return (
    <div className="relative flex w-80 flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md card">
      <div className="relative mx-4 -mt-6 h-40 overflow-hidden rounded-xl bg-blue-gray-500 bg-clip-border text-white shadow-lg shadow-blue-gray-500/40 bg-gradient-to-r from-blue-500 to-blue-600">
      </div>
      <div className="p-6">
        {            author?.map((name)=><h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased">{name}</h5>)
}
        <p className="block font-sans text-base font-light leading-relaxed text-inherit antialiased">
          {
                title
          }
        </p>
      </div>
      <div className="p-6 pt-0">
        <span>Publish year: </span>
       {
        first_publish_year
       }
      </div>
    </div>
  );
}

export default Card;
