import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import FooterSection from "../../components/Footer";
import { projectsData } from "../../Data/projectData.js";

const ServiceDetail = () => {
  const { category, projectId } = useParams();
  const categoryData = projectsData[category];
  if (!categoryData) return <p>{console.log(categoryData)}Category not found</p>;

  const project = categoryData.items.find(
    (item) => item.id === parseInt(projectId)
  );
  if (!project) return <p>Project not found</p>;

  return (
    <div className="mt-[120px]">
      <Navbar />
      <div className="max-w-6xl mx-auto py-12">
        <h2 className="text-3xl font-semibold mb-4">{project.title}</h2>
        <p className="mb-8">{project.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${project.title} ${idx + 1}`}
              className="w-full h-[300px] object-cover rounded-lg shadow-md"
            />
          ))}
        </div>
      </div>
      <FooterSection />
    </div>
  );
};

export default ServiceDetail;
