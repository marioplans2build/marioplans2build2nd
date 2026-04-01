import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Moon, Sun, X, Upload } from "lucide-react";

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [role, setRole] = useState(null);
  const [auth, setAuth] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [activeProject, setActiveProject] = useState(null);
  const [projects, setProjects] = useState([]);

  const handleLogin = () => {
    if (username === "marioplans2build" && password === "Superm@rio30") {
      setAuth(true);
      setRole("owner");
    } else {
      alert("Invalid credentials");
    }
  };

  const addProject = () => {
    setProjects([
      ...projects,
      { title: "New Project", desc: "Description", link: "", file: null }
    ]);
  };

  const handleFileUpload = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;
    const updated = [...projects];
    updated[index].file = URL.createObjectURL(file);
    setProjects(updated);
  };

  if (!role) {
    return (
      <div className="h-screen flex items-center justify-center gap-4">
        <Button onClick={() => setRole("client")}>I'm a Client</Button>
        <Button onClick={() => setRole("owner")}>I'm the Owner</Button>
      </div>
    );
  }

  if (role === "owner" && !auth) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4">
        <input placeholder="Username" onChange={(e)=>setUsername(e.target.value)} className="border p-2" />
        <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} className="border p-2" />
        <Button onClick={handleLogin}>Login</Button>
      </div>
    );
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">

        {/* TOGGLE */}
        <div className="fixed top-4 right-4">
          <Button variant="outline" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </Button>
        </div>

        {/* HERO */}
        <section className="text-center py-20">
          <h1 className="text-4xl font-bold">Mario Puddunan</h1>
          <p>Licensed Civil Engineer</p>
        </section>

        {/* OWNER CONTROLS */}
        {role === "owner" && (
          <div className="max-w-5xl mx-auto px-6 mb-6">
            <Button onClick={addProject}>+ Add Project</Button>
          </div>
        )}

        {/* PORTFOLIO */}
        <section className="max-w-5xl mx-auto py-10 px-6">
          <h2 className="text-2xl mb-4">Portfolio</h2>
          <div className="grid gap-4">
            {projects.map((p, i) => (
              <Card key={i}>
                <CardContent className="p-4">

                  <input
                    disabled={role !== "owner"}
                    value={p.title}
                    onChange={(e) => {
                      const updated = [...projects];
                      updated[i].title = e.target.value;
                      setProjects(updated);
                    }}
                    className="font-bold w-full"
                  />

                  <textarea
                    disabled={role !== "owner"}
                    value={p.desc}
                    onChange={(e) => {
                      const updated = [...projects];
                      updated[i].desc = e.target.value;
                      setProjects(updated);
                    }}
                    className="w-full"
                  />

                  {/* GOOGLE DRIVE LINK */}
                  <input
                    disabled={role !== "owner"}
                    placeholder="Paste Google Drive link"
                    value={p.link}
                    onChange={(e) => {
                      const updated = [...projects];
                      updated[i].link = e.target.value;
                      setProjects(updated);
                    }}
                    className="w-full mt-2"
                  />

                  {/* DRAG & DROP FILE */}
                  {role === "owner" && (
                    <div className="border-dashed border-2 p-4 mt-3 text-center">
                      <Upload className="mx-auto mb-2" />
                      <p>Upload file</p>
                      <input type="file" onChange={(e)=>handleFileUpload(e, i)} />
                    </div>
                  )}

                  {role === "client" && (
                    <Button onClick={() => setActiveProject(p)} className="mt-2">View</Button>
                  )}

                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* MODAL */}
        {activeProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded max-w-lg w-full">
              <button onClick={() => setActiveProject(null)} className="float-right"><X /></button>
              <h3 className="text-xl font-bold">{activeProject.title}</h3>
              <p className="mt-2">{activeProject.desc}</p>

              {activeProject.file && (
                <a href={activeProject.file} target="_blank" className="block mt-3 underline">View Uploaded File</a>
              )}

              {activeProject.link && (
                <a href={activeProject.link} target="_blank" className="block mt-2 underline">Open Google Drive</a>
              )}

            </div>
          </div>
        )}

        {/* RESUME */}
        <section className="max-w-5xl mx-auto py-10 px-6">
          <h2 className="text-2xl mb-4">Resume</h2>
          <iframe src="/resume.pdf" className="w-full h-96 border" title="Resume" />
          <p className="mt-4">
            To download, email: <a href="mailto:puddunanmario@gmail.com" className="underline">puddunanmario@gmail.com</a>
          </p>
        </section>

      </div>
    </div>
  );
}
