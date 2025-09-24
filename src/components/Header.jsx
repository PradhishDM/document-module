import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogFooter,
} from "./ui/dialog";

import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useState } from "react";
import MainSection from "./MainSection";

export const Header = () => {
  const [applicants, setApplicants] = useState([]);
  const [enteredName, setEnteredName] = useState("");
  const [dialogOpen, setDilaogOpen] = useState(false);
  const [selectedAppIndex, setSelectedAppIndex] = useState(null);

  const handleSave = () => {
    setApplicants((prev) => [...prev, enteredName]);
    setEnteredName("");
    setDilaogOpen(!dialogOpen);
  };

  console.log("Applicants", applicants);

  const handleDelete = (deleteItem) => {
    setApplicants(applicants.filter((item, i) => i !== deleteItem));

    if (setSelectedAppIndex === deleteItem) {
      setSelectedAppIndex(null);
    } else if (selectedAppIndex > deleteItem) {
      setSelectedAppIndex(selectedAppIndex - 1);
    }
  };

  return (
    <div className="mt-20">
      <div className="flex justify-between m-1">
        <div>
          <h3 className="font-bold text-4xl text-slate-600">Document Upload</h3>
        </div>
        <div>
          <Dialog open={dialogOpen} onOpenChange={setDilaogOpen}>
            <DialogTrigger asChild>
              <div className="flex border p-3 pr-6 m-2 bg-blue-500 text-white text-lg font-bold rounded-lg hover:bg-blue-600 cursor-pointer">
                <div className="mx-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6 w-6 h-6 stroke-2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    />
                  </svg>
                </div>
                <button className="text-base ">Add Applicant</button>
              </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg h-72 lg:w-2/3 bg-white">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-slate-700">
                  Add Applicant
                </DialogTitle>
              </DialogHeader>
              <div className="h-0">
                <Label
                  htmlFor="name"
                  className="text-left text-gray-500 text-md"
                >
                  Name
                </Label>
              </div>
              <div className="">
                <Input
                  id="name"
                  className="col-span-6"
                  value={enteredName}
                  onChange={(e) => setEnteredName(e.target.value)}
                />
              </div>
              <DialogFooter className="sm:justify-end">
                <div className="flex border justify-between p-2 px-6 h-12 bg-blue-500 text-white text-lg font-bold rounded-lg hover:bg-blue-600 cursor-pointer">
                  <div className="flex mr-1 items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6 w-6 h-6 stroke-2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 12.75 6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <button onClick={handleSave}>Save</button>
                </div>
                <DialogClose asChild>
                  <div className="flex border justify-between p-2 px-6 h-12 bg-gray-500 text-white text-lg font-bold rounded-lg hover:bg-gray-600 cursor-pointer">
                    <div className="flex mr-1 items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18 18 6M6 6l12 12"
                        />
                      </svg>
                    </div>
                    <button type="button">Cancel</button>
                  </div>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex mt-12">
        {applicants.map((applicant, index) => {
          return (
            <div className="flex mx-2" key={index}>
              <div
                className={`cursor-pointer mx-2 px-4 py-2 flex items-center rounded-t-lg transition-colors ${
                  selectedAppIndex === index
                    ? "text-blue-600 font-bold border-b-2 border-blue-600"
                    : "text-gray-600 font-bold hover:text-gray-800"
                }`}
                onClick={() => setSelectedAppIndex(index)}
              >
                <h6>{applicant}</h6>
              </div>
              <div className="flex border p-3  m-2 bg-blue-500 text-white text-lg font-bold rounded-lg hover:bg-blue-600 cursor-pointer">
                <button
                  onClick={() => {
                    handleDelete(index);
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                    />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="">
        <hr className="border-t-2 border-gray-200" />
      </div>

      <div>
        <MainSection
          applicants={applicants}
          selectedAppIndex={selectedAppIndex}
          setSelectedAppIndex={setSelectedAppIndex}
        />
      </div>
    </div>
  );
};
