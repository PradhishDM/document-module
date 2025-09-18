export const FooterSection = () => {
  return (
    <div>
      <div className="flex justify-between m-1">
        <div className="flex border p-3 pr-6 m-2 bg-blue-500 text-white text-lg font-bold rounded-lg hover:bg-blue-600 cursor-pointer">
          <div className="mx-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-5 w-5 h-6 stroke-2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
          </div>

          <button className="text-base ">Back</button>
        </div>
        <div className="flex border p-3 pr-6 m-2 bg-blue-500 text-white text-lg font-bold rounded-lg hover:bg-blue-600 cursor-pointer">
          <div className="mx-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-5 w-5 h-6 stroke-2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </div>

          <button className="text-base ">Next</button>
        </div>
      </div>
    </div>
  );
};
