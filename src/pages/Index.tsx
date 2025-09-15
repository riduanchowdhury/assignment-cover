import { useState, useRef } from "react";
import { AssignmentForm, AssignmentData } from "@/components/AssignmentForm";
import { AssignmentPreview } from "@/components/AssignmentPreview";
import { Button } from "@/components/ui/button";
import { PrinterIcon, EyeIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const previewRef = useRef<HTMLDivElement>(null);
  
  const [assignmentData, setAssignmentData] = useState<AssignmentData>({
    department: "DEPARTMENT OF BIOCHEMISTRY AND MOLECULAR BIOLOGY",
    courseTitle: "Clinical Biochemistry",
    courseCode: "BMB-3602",
    assignmentTitle: "Clinical Application of Enzymes and Isoenzymes",
    studentName: "Riduan Chowdhury",
    classRoll: "487",
    batchNo: "15th",
    semester: "6th",
    lecturerName: "Md. Al Tareq Mia",
    lecturerTitle: "Lecturer",
    lecturerDepartment: "Department of Biochemistry & Molecular Biology",
    submissionDate: "2025-09-16",
  });

  const [showPreview, setShowPreview] = useState(false);

  const handleDataChange = (data: AssignmentData) => {
    setAssignmentData(data);
  };

  const handlePreview = () => {
    setShowPreview(true);
    toast({
      title: "Preview Generated",
      description: "Your assignment cover page is ready to view and print.",
    });
  };

  const handlePrint = () => {
    if (previewRef.current) {
      const printContent = previewRef.current.innerHTML;
      const originalContent = document.body.innerHTML;
      
      document.body.innerHTML = printContent;
      window.print();
      document.body.innerHTML = originalContent;
      window.location.reload();
    }
  };

  const handleBackToForm = () => {
    setShowPreview(false);
  };

  return (
    <div className="min-h-screen bg-secondary/30 py-8">
      <div className="container mx-auto px-4">
        <header className="text-center mb-8 no-print">
          <h1 className="text-4xl font-bold text-academic-navy mb-2 font-academic">
            Assignment Cover Page Generator
          </h1>
          <p className="text-lg text-academic-muted">
            Create professional assignment cover pages for Gono Bishwabidyalay
          </p>
        </header>

        {!showPreview ? (
          <div className="flex justify-center">
            <AssignmentForm
              data={assignmentData}
              onChange={handleDataChange}
              onPreview={handlePreview}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-center gap-4 no-print">
              <Button
                onClick={handleBackToForm}
                variant="outline"
                className="flex items-center gap-2"
              >
                <EyeIcon className="w-4 h-4" />
                Edit Details
              </Button>
              <Button
                onClick={handlePrint}
                className="flex items-center gap-2 bg-academic-navy hover:bg-academic-navy/90"
              >
                <PrinterIcon className="w-4 h-4" />
                Print Cover Page
              </Button>
            </div>

            <div className="flex justify-center">
              <AssignmentPreview ref={previewRef} data={assignmentData} />
            </div>

            <div className="text-center no-print">
              <p className="text-sm text-academic-muted">
                Use your browser's print function or click the Print button above to print this cover page.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;