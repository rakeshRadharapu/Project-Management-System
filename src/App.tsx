import React, { useContext } from "react";
import { RouterProvider } from "react-router-dom";
import router from "./routes";
import { ThemeContext } from "./context/theme";
import { ProjectsProvider } from "./context/projects/context";
import { MembersProvider } from "./context/members/context";
import { TranslationProvider } from "./context/translate";

const App = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      className={`h-screen w-full mx-auto py-2 ${
        theme === "dark" ? "dark" : ""
      }`}
    >
      <TranslationProvider>
        <ProjectsProvider>
          <MembersProvider>
            <RouterProvider router={router} />
          </MembersProvider>
        </ProjectsProvider>
      </TranslationProvider>
    </div>
  );
};
export default App;
