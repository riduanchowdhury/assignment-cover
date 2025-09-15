import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export interface AssignmentData {
  department: string;
  courseTitle: string;
  courseCode: string;
  assignmentTitle: string;
  studentName: string;
  classRoll: string;
  batchNo: string;
  semester: string;
  lecturerName: string;
  lecturerTitle: string;
  lecturerDepartment: string;
  submissionDate: string;
}

interface AssignmentFormProps {
  data: AssignmentData;
  onChange: (data: AssignmentData) => void;
  onPreview: () => void;
}

export const AssignmentForm = ({ data, onChange, onPreview }: AssignmentFormProps) => {
  const handleChange = (field: keyof AssignmentData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card className="w-full max-w-md academic-form">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-academic-navy">
          Assignment Cover Page Generator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="department">Department</Label>
          <Input
            id="department"
            value={data.department}
            onChange={(e) => handleChange("department", e.target.value)}
            placeholder="e.g., Department of Biochemistry and Molecular Biology"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label htmlFor="courseCode">Course Code</Label>
            <Input
              id="courseCode"
              value={data.courseCode}
              onChange={(e) => handleChange("courseCode", e.target.value)}
              placeholder="e.g., BMB-3602"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="courseTitle">Course Title</Label>
            <Input
              id="courseTitle"
              value={data.courseTitle}
              onChange={(e) => handleChange("courseTitle", e.target.value)}
              placeholder="e.g., Clinical Biochemistry"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="assignmentTitle">Assignment Title</Label>
          <Textarea
            id="assignmentTitle"
            value={data.assignmentTitle}
            onChange={(e) => handleChange("assignmentTitle", e.target.value)}
            placeholder="e.g., Clinical Application of Enzymes and Isoenzymes"
            rows={2}
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label htmlFor="studentName">Student Name</Label>
            <Input
              id="studentName"
              value={data.studentName}
              onChange={(e) => handleChange("studentName", e.target.value)}
              placeholder="e.g., Riduan Chowdhury"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="classRoll">Class Roll</Label>
            <Input
              id="classRoll"
              value={data.classRoll}
              onChange={(e) => handleChange("classRoll", e.target.value)}
              placeholder="e.g., 487"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label htmlFor="batchNo">Batch No</Label>
            <Input
              id="batchNo"
              value={data.batchNo}
              onChange={(e) => handleChange("batchNo", e.target.value)}
              placeholder="e.g., 15th"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="semester">Semester</Label>
            <Input
              id="semester"
              value={data.semester}
              onChange={(e) => handleChange("semester", e.target.value)}
              placeholder="e.g., 6th"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="lecturerName">Lecturer Name</Label>
          <Input
            id="lecturerName"
            value={data.lecturerName}
            onChange={(e) => handleChange("lecturerName", e.target.value)}
            placeholder="e.g., Md. Al Tareq Mia"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="lecturerTitle">Lecturer Title</Label>
          <Input
            id="lecturerTitle"
            value={data.lecturerTitle}
            onChange={(e) => handleChange("lecturerTitle", e.target.value)}
            placeholder="e.g., Lecturer"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="lecturerDepartment">Lecturer Department</Label>
          <Input
            id="lecturerDepartment"
            value={data.lecturerDepartment}
            onChange={(e) => handleChange("lecturerDepartment", e.target.value)}
            placeholder="e.g., Department of Biochemistry & Molecular Biology"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="submissionDate">Submission Date</Label>
          <Input
            id="submissionDate"
            type="date"
            value={data.submissionDate}
            onChange={(e) => handleChange("submissionDate", e.target.value)}
          />
        </div>

        <Button 
          onClick={onPreview} 
          className="w-full bg-academic-navy hover:bg-academic-navy/90 text-white"
        >
          Generate & Preview Cover Page
        </Button>
      </CardContent>
    </Card>
  );
};