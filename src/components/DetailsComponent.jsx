import React from "react";
import { useParams } from "react-router-dom";

const ProjectDetails = () => {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">
        Project {id} Details
      </h2>
      <p className="text-gray-700">
        This is a detailed description for Project {id}. You can add images,
        features, or case studies here.
      </p>
    </div>
  );
};

export default ProjectDetails;
