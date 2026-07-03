import { useEffect, useState } from "react";

import { AuthExperience } from "@/components/auth-experience";
import { LearnerExperience } from "@/components/learner-experience";
import { PublicExperience } from "@/components/public-experience";

type Theme = "dark" | "light";
type Surface = "public" | "login" | "register" | "learner";
type LearnerEntry = "selection" | "diagnostico";

function App(): JSX.Element {
  const [theme, setTheme] = useState<Theme>("dark");
  const [surface, setSurface] = useState<Surface>("public");
  const [learnerEntry, setLearnerEntry] = useState<LearnerEntry>("selection");
  const [learnerPersona, setLearnerPersona] = useState<"Marina Rocha" | "Lucas Almeida" | undefined>(undefined);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  return surface === "public" ? (
    <PublicExperience
      onOpenLogin={() => {
        setLearnerEntry("selection");
        setLearnerPersona("Marina Rocha");
        setSurface("learner");
      }}
      onOpenRegister={() => setSurface("register")}
      onSubscribe={() => setSurface("register")}
      theme={theme}
      onThemeChange={setTheme}
    />
  ) : surface === "login" || surface === "register" ? (
    <AuthExperience
      mode={surface}
      onBackToPublic={() => setSurface("public")}
      onSubmit={() => {
        setLearnerEntry("diagnostico");
        setLearnerPersona(undefined);
        setSurface("learner");
      }}
      theme={theme}
      onThemeChange={setTheme}
    />
  ) : (
    <LearnerExperience
      initialEntry={learnerEntry}
      initialPersona={learnerPersona}
      onBackToPublic={() => setSurface("public")}
      theme={theme}
      onThemeChange={setTheme}
    />
  );
}

export default App;
