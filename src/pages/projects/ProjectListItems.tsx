import React from "react";
import { useProjectsState } from "../../context/projects/context";
import { Link } from "react-router-dom";
import { useTranslate } from "../../context/translate";
import { ProjectsState } from "../../context/projects/reducer";

export default function ProjectListItems() {
  const { t } = useTranslate();
  const state = useProjectsState() as ProjectsState;
  const { projects, isLoading, isError, errorMessage } = state;

  if (projects.length === 0 && isLoading) {
    return <span>{t("Loading")}...</span>;
  }

  if (isError) {
    return <span>{errorMessage}</span>;
  }

  return (
    <>
      {projects.map((project) => (
        <Link
          key={project.id}
          to={`${project.id}`}
          className="block p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
        >
          <h5 className="mb-2 text-xl font-medium tracking-tight text-gray-900 dark:text-white">
            {project.name}
          </h5>
        </Link>
      ))}
    </>
  );
}
