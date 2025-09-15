import { forwardRef } from "react";
import "../corner-box.css";
import { AssignmentData } from "./AssignmentForm";
import universityLogo from "@/assets/university-logo.png";

interface AssignmentPreviewProps {
  data: AssignmentData;
}

export const AssignmentPreview = forwardRef<HTMLDivElement, AssignmentPreviewProps>(
  ({ data }, ref) => {
    const formatDate = (dateString: string) => {
      if (!dateString) return "";
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    };

    return (
      <div
        ref={ref}
        className="w-full max-w-2xl mx-auto bg-academic-paper p-8 print-page relative"
        style={{ aspectRatio: "210/297" }}
      >
        {/* Decorative Corner Box */}
        <div className="corner-box">
          <div className="border-line border-top"></div>
          <div className="border-line border-bottom"></div>
          <div className="border-line border-left"></div>
          <div className="border-line border-right"></div>
        </div>
        {/* University Header */}
        <div className="text-center mb-6 mt-12">
          <h1 className="academic-title text-5xl font-extrabold mb-1 tracking-widest uppercase">
            GONO BISHWABIDYALAY
          </h1>
          <div className="academic-content text-lg mb-4 font-semibold tracking-wide">
            Nolam, Mirzanagar, Savar, Dhaka - 1344
          </div>
          {/* University Logo */}
          <div className="flex justify-center mb-6">
            <img 
              src={universityLogo} 
              alt="Gono Bishwabidyalay Logo" 
              className="w-44 h-auto"
            />
          </div>
        </div>

        {/* Department */}
        <div className="text-center mb-8">
          <h2 className="academic-title text-3xl font-bold uppercase tracking-wider">
            {data.department || "DEPARTMENT NAME"}
          </h2>
        </div>

        {/* Course Information */}
        <div className="mb-8 space-y-3 pl-20 course-info-print">
          <div className="academic-content text-2xl">
            <span className="font-bold">COURSE TITLE :</span> {data.courseTitle || "Course Title"}
          </div>
          <div className="academic-content text-2xl">
            <span className="font-bold">COURSE CODE :</span> {data.courseCode || "Course Code"}
          </div>
        </div>

        {/* Assignment Title */}
        <div className="text-center mb-12">
          <h3 className="academic-title text-2xl font-bold mb-2">
            An Assignment On:
          </h3>
          <div className="academic-title text-2xl font-semibold">
            {data.assignmentTitle || "Assignment Title"}
          </div>
        </div>

  {/* Submitted To and Submitted By */}
  <div className="mb-8 mt-12 submitted-block-print">
          <table className="w-full border-separate [border-spacing:0_0]">
            <tbody>
              <tr>
                <td className="align-top w-1/2 pr-4 border-r-2 border-black pl-8">
                  <div className="text-center mb-4">
                    <span className="academic-title text-xl underline">Submitted To</span>
                  </div>
                  <div className="academic-content text-lg space-y-1 text-left pl-6">
                    <div className="font-bold">{data.lecturerName || "Lecturer Name"}</div>
                    <div>{data.lecturerTitle || "Lecturer Title"},</div>
                    <div>{data.lecturerDepartment || "Department"}</div>
                    <div>Gono Bishwabidyalay</div>
                  </div>
                </td>
                <td className="align-top w-1/2 pl-4">
                  <div className="text-center mb-4">
                    <span className="academic-title text-xl underline">Submitted By</span>
                  </div>
                  <div className="academic-content text-lg space-y-1 text-left pl-4">
                    <div><span className="font-bold">Name :</span> {data.studentName || "Student Name"}</div>
                    <div><span className="font-bold">Class Roll :</span> {data.classRoll || "Roll Number"}</div>
                    <div><span className="font-bold">Batch No :</span> {data.batchNo || "Batch"}</div>
                    <div><span className="font-bold">Semester :</span> {data.semester || "Semester"}</div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Submission Date - always at very bottom, just above border */}
        <div
          className="w-full flex justify-center items-center"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: '18px',
            margin: 0,
            padding: 0,
            zIndex: 30,
            pointerEvents: 'none',
          }}
        >
          <p className="academic-title text-xl bg-academic-paper px-2">
            Submission Date : {formatDate(data.submissionDate) || "Submission Date"}
          </p>
        </div>
      </div>
    );
  }
);

AssignmentPreview.displayName = "AssignmentPreview";