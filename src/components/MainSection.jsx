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
import FileUpload from "./FileUpload";

const MainSection = ({ applicants, selectedAppIndex, setSelectedAppIndex }) => {
  const [documentsMap, setDocumentsMap] = useState({});
  const [docName, setDocName] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDocIndex, setSelectedDocIndex] = useState(null);

  const handleDocSave = () => {
    setDocumentsMap((prev) => {
      const currentDocs = prev[selectedAppIndex] || [];
      return {
        ...prev,
        [selectedAppIndex]: [...currentDocs, { name: docName }],
      };
    });
    setDocName("");
    setDialogOpen(false);
    setSelectedDocIndex((documentsMap[selectedAppIndex] || []).length);
  };

  const handleNextDoc = () => {
    if (applicants.length === 0) return;

    if (selectedDocIndex === null) {
      setSelectedDocIndex(0);
      return;
    }

    if (selectedDocIndex < currentDocuments.length - 1) {
      setSelectedDocIndex(selectedDocIndex + 1);
    } else {
      if (
        selectedAppIndex !== null &&
        selectedAppIndex < applicants.length - 1
      ) {
        setSelectedAppIndex(selectedAppIndex + 1);
        setSelectedDocIndex(0);
      } else {
        setSelectedAppIndex(0);
        setSelectedDocIndex(0);
      }
    }
  };

  const handleBackDoc = () => {
    if (applicants.length === 0) return;

    if (selectedDocIndex === null) {
      setSelectedDocIndex(0);
      return;
    }

    if (selectedDocIndex > 0) {
      setSelectedDocIndex(selectedDocIndex - 1);
    } else {
      // Move to previous applicant if any
      if (selectedAppIndex !== null && selectedAppIndex > 0) {
        const prevApplicantIndex = selectedAppIndex - 1;
        const prevApplicantDocs = documentsMap[prevApplicantIndex] || [];
        setSelectedAppIndex(prevApplicantIndex);
        setSelectedDocIndex(
          prevApplicantDocs.length > 0 ? prevApplicantDocs.length - 1 : null
        );
      } else {
        // Wrap to last applicant and last doc
        const lastApplicantIndex = applicants.length - 1;
        const lastApplicantDocs = documentsMap[lastApplicantIndex] || [];
        setSelectedAppIndex(lastApplicantIndex);
        setSelectedDocIndex(
          lastApplicantDocs.length > 0 ? lastApplicantDocs.length - 1 : null
        );
      }
    }
  };

  const currentDocuments =
    selectedAppIndex !== null ? documentsMap[selectedAppIndex] || [] : [];

  return (
    <>
      <div className="mx-2 flex gap-8 ">
        {applicants.length > 0 && selectedAppIndex !== null && (
          <>
            <div className="rounded p-4">
              {currentDocuments.length === 0 && (
                <h6 className="text-gray-600 text-md w-48 mb-10">
                  No documents available
                </h6>
              )}

              {currentDocuments.map((doc, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedDocIndex(index)}
                  className={`cursor-pointer p-4 mb-4 rounded text-center ${
                    index === selectedDocIndex
                      ? "bg-blue-500 text-white font-semibold"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {doc.name}
                </div>
              ))}
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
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
                    <button className="text-base">Add</button>
                  </div>
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg h-72 lg:w-2/3 bg-white">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-slate-700">
                      Add Document
                    </DialogTitle>
                  </DialogHeader>

                  <div className="mb-4 mt-4">
                    <Label
                      htmlFor="doc-name"
                      className="text-left text-gray-500 text-md"
                    >
                      Document Name
                    </Label>
                    <Input
                      id="doc-name"
                      className="col-span-4 mt-2"
                      value={docName}
                      onChange={(e) => setDocName(e.target.value)}
                    />
                  </div>

                  <DialogFooter className=" sm:justify-end">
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
                      <button onClick={handleDocSave}>Save</button>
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

            <div className="flex w-full m-0">
              {selectedDocIndex !== null ? (
                <FileUpload />
              ) : (
                <div className="text-gray-500 italic"></div>
              )}
            </div>
          </>
        )}
      </div>

      <div>
        <div>
          <div className="flex justify-between m-1">
            <div
              onClick={handleBackDoc}
              className="flex border p-3 pr-6 m-2 bg-blue-500 text-white text-lg font-bold rounded-lg hover:bg-blue-600 cursor-pointer"
            >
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

            <div
              onClick={handleNextDoc}
              className="flex border p-3 pr-6 m-2 bg-blue-500 text-white text-lg font-bold rounded-lg hover:bg-blue-600 cursor-pointer"
            >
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
      </div>
    </>
  );
};

export default MainSection;
