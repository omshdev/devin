// import { useEffect, useRef, useState } from "react";
// import GithubRepoPicker, {
// } from "../components/GithubRepoPicker";
// import {
//   Activity,
//   ArrowUp,
//   Bell,
//   BookOpen,
//   Check,
//   CircleHelp,
//   Clock3,
//   Code2,
//   Command,
//   FileCode2,
//   FolderGit2,
//   Github,
//   LayoutDashboard,
//   LogOut,
//   Menu,
//   MoreHorizontal,
//   Paperclip,
//   Plus,
//   Search,
//   Send,
//   Settings,
//   Sparkles,
//   X,
// } from "lucide-react";
// import axios from "axios";

// import { useAuth } from "../context/AuthContext";
// import Brand from "../components/Brand";

// // Change this in your .env file if your backend URL is different.
// // Vite example: VITE_API_URL=http://localhost:3000
// const API_URL =
//   import.meta.env.VITE_API_URL || "http://localhost:3000";

// type GithubRepository = {
//   id: number;
//   name: string;
//   fullName: string;
//   private: boolean;
//   url: string;
//   description: string | null;
//   defaultBranch: string;
// };

// type Session = {
//   title: string;
//   time: string;
//   active?: boolean;
// };

// const initialSessions: Session[] = [
//   {
//     title: "Build an onboarding flow",
//     time: "12 min ago",
//     active: true,
//   },
//   {
//     title: "Fix mobile navigation issue",
//     time: "Yesterday",
//   },
//   {
//     title: "Review API error handling",
//     time: "Yesterday",
//   },
//   {
//     title: "Add dark mode support",
//     time: "Mon",
//   },
// ];

// export default function DashboardPage() {
//   const { user, signOut } = useAuth();

//   // Dashboard state
//   const [sessions, setSessions] = useState<Session[]>(initialSessions);
//   const [active, setActive] = useState(0);
//   const [prompt, setPrompt] = useState("");
//   const [sending, setSending] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [notice, setNotice] = useState("");

//   const [attachedRepos, setAttachedRepos] =
//   useState<GithubRepository[]>([]);
  
//   // File attachment state
//   const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const email = user?.email || "Developer";

//   const displayName =
//     user?.user_metadata?.full_name ||
//     user?.user_metadata?.name ||
//     email.split("@")[0];

//   // Show a message when GitHub redirects back after installation.
//   useEffect(() => {
//     const params = new URLSearchParams(window.location.search);

//     if (params.get("github") === "connected") {
//       setNotice("GitHub connected successfully. Add a repository to continue.");

//       // Remove the query parameter without reloading the page.
//       params.delete("github");

//       const query = params.toString();
//       const newUrl =
//         window.location.pathname +
//         (query ? `?${query}` : "") +
//         window.location.hash;

//       window.history.replaceState({}, "", newUrl);
//     }
//   }, []);

//   // // Create a new session.
//   // const startSession = () => {
//   //   setSessions((previous) => [
//   //     {
//   //       title: "New task",
//   //       time: "Just now",
//   //       active: true,
//   //     },
//   //     ...previous.map((session) => ({
//   //       ...session,
//   //       active: false,
//   //     })),
//   //   ]);

//   //   setActive(0);
//   //   setPrompt("");
//   //   setSelectedRepo(null);
//   //   setAttachedFiles([]);

//   //   setNotice("New session created.");
//   // };

//   // Connect GitHub or show repositories if already connected.
  
//     //   const repos: GithubRepository[] =
//     //     response.data.repositories || [];

//     //   setRepositories(repos);
//     //   setRepoSearch("");
//     //   setShowRepoPicker(true);
//     // } catch (error) {
//     //   if (
//     //     axios.isAxiosError(error) &&
//     //     error.response?.status === 409
//     //   ) {
//     //     try {
//     //       const response = await axios.post(
//     //         `${API_URL}/github/connect`,
//     //         {},
//     //         {
//     //           withCredentials: true,
//     //         }
//     //       );

//     //       if (!response.data.installUrl) {
//     //         throw new Error("GitHub installation URL was not returned.");
//     //       }

//     //       window.location.href = response.data.installUrl;
//     //       return;
//     //     } catch (connectError) {
//     //       console.error("GitHub connection error:", connectError);
//     //       setNotice("Could not start GitHub connection.");
//     //     }

//     //     return;
//     //   }

//     //   console.error("GitHub repository error:", error);

//     //   if (
//     //     axios.isAxiosError(error) &&
//     //     error.response?.status === 401
//     //   ) {
//     //     setNotice("Please sign in again before connecting GitHub.");
//     //   } else {
//     //     setNotice("Could not load GitHub repositories.");
//     //   }
//     // } finally {
//     //   setLoadingRepos(false);
//     // }

  
//   // Open the native file picker.
//   const handleAttachFiles = () => {
//     fileInputRef.current?.click();
//   };

//   // Store selected files in the composer.
//   const handleFileChange = (
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const files = Array.from(event.target.files || []);

//     if (files.length > 0) {
//       setAttachedFiles((previous) => [...previous, ...files]);
//     }

//     // Allows selecting the same file again.
//     event.target.value = "";
//   };

//   const handleRemoveFile = (fileIndex: number) => {
//     setAttachedFiles((previous) =>
//       previous.filter((_, index) => index !== fileIndex)
//     );
//   };

//   // Create a demo session.
//   // Replace this with your actual agent task API when ready.
//   // const submit = async () => {
//   //   if (!prompt.trim() || sending) return;

//   //   const title =
//   //     prompt.trim().length > 42
//   //       ? `${prompt.trim().slice(0, 42)}…`
//   //       : prompt.trim();

//   //   setSending(true);

//   //   setSessions((previous) => [
//   //     {
//   //       title,
//   //       time: "Just now",
//   //       active: true,
//   //     },
//   //     ...previous.map((session) => ({
//   //       ...session,
//   //       active: false,
//   //     })),
//   //   ]);

//   //   setActive(0);

//   //   setNotice(
//   //     selectedRepo
//   //       ? `Task prepared for ${selectedRepo.fullName}. Connect your agent execution API to run it.`
//   //       : "Task created. Attach a repository before running your coding agent."
//   //   );

//   //   setPrompt("");
//   //   setSending(false);
//   // };

//   const submit = async () => {
//   if (!prompt.trim()) return;

//   try {
//     setSending(true);

//     const response = await axios.post(
//       `${API_URL}/tasks`,
//       {
//         prompt,
//         repositoryIds: attachedRepos.map((repo) => repo.id),
//       },
//       { withCredentials: true }
//     );

//     console.log("Task created:", response.data);

//     setPrompt("");
//     setAttachedRepos([]);
//     setNotice("Task created successfully.");
//   } catch (error) {
//     console.error(error);
//     setNotice("Could not create task.");
//   } finally {
//     setSending(false);
//   }
// };

//   const filteredRepositories = repositories.filter((repo) =>
//     repo.fullName.toLowerCase().includes(repoSearch.toLowerCase())
//   );

//   return (
//     <div className="dashboard">
//       {/* Sidebar */}
//       <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
//         <div className="sidebar-head">
//           <Brand />

//           <button
//             className="icon-button mobile-close"
//             onClick={() => setSidebarOpen(false)}
//             aria-label="Close sidebar"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         <button className="new-task" onClick={startSession}>
//           <Plus size={17} />
//           New task
//           <span>⌘ K</span>
//         </button>

//         <div className="sidebar-section">
//           <span className="sidebar-label">WORKSPACE</span>

//           <button className="side-link selected">
//             <LayoutDashboard size={16} />
//             Overview
//           </button>

//           {/* <button
//             className="side-link"
//             onClick={handleAddGithubRepo}
//             disabled={loadingRepos}
//           >
//             <FolderGit2 size={16} />
//             Repositories
//           </button> */}

//           <GithubRepoPicker
//   onAttach={(repos) => {
//     setAttachedRepos(repos);
//     setNotice(`${repos.length} repositories attached.`);
//   }}
// />

//           <button
//             className="side-link"
//             onClick={() =>
//               setNotice("Activity feed is coming with backend integration.")
//             }
//           >
//             <Activity size={16} />
//             Activity
//           </button>
//         </div>

//         {/* Recent sessions */}
//         <div className="session-list">
//           <div className="session-heading">
//             <span className="sidebar-label">RECENT SESSIONS</span>

//             <button
//               className="icon-button"
//               onClick={startSession}
//               aria-label="New session"
//             >
//               <Plus size={15} />
//             </button>
//           </div>

//           {sessions.map((session, index) => (
//             <button
//               key={`${session.title}-${index}`}
//               className={`session-item ${
//                 active === index ? "session-active" : ""
//               }`}
//               onClick={() => {
//                 setActive(index);

//                 setSessions((previous) =>
//                   previous.map((item, itemIndex) => ({
//                     ...item,
//                     active: itemIndex === index,
//                   }))
//                 );
//               }}
//             >
//               <span className="session-indicator" />

//               <span className="session-text">
//                 <strong>{session.title}</strong>
//                 <small>{session.time}</small>
//               </span>

//               <MoreHorizontal size={15} />
//             </button>
//           ))}
//         </div>

//         {/* Sidebar bottom */}
//         <div className="sidebar-bottom">
//           <button
//             className="side-link"
//             onClick={() => setNotice("Settings are coming soon.")}
//           >
//             <Settings size={16} />
//             Settings
//           </button>

//           <button
//             className="side-link"
//             onClick={() => setNotice("Help center is coming soon.")}
//           >
//             <CircleHelp size={16} />
//             Help & feedback
//           </button>

//           <div className="user-profile">
//             <div className="user-avatar">
//               {displayName.slice(0, 1).toUpperCase()}
//             </div>

//             <div className="user-meta">
//               <strong>{displayName}</strong>
//               <small>{email}</small>
//             </div>

//             <button
//               className="icon-button"
//               title="Sign out"
//               onClick={() =>
//                 signOut().catch((error: Error) =>
//                   setNotice(error.message)
//                 )
//               }
//             >
//               <LogOut size={16} />
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* Mobile sidebar overlay */}
//       {sidebarOpen && (
//         <button
//           className="sidebar-scrim"
//           onClick={() => setSidebarOpen(false)}
//           aria-label="Close menu"
//         />
//       )}

//       {/* Main content */}
//       <main className="dashboard-main">
//         {/* Header */}
//         <header className="dash-header">
//           <div className="dash-header-left">
//             <button
//               className="icon-button mobile-menu"
//               onClick={() => setSidebarOpen(true)}
//               aria-label="Open sidebar"
//             >
//               <Menu size={19} />
//             </button>

//             <span className="breadcrumb">
//               Workspace <span>/</span> Overview
//             </span>
//           </div>

//           <div className="dash-header-right">
//             <span className="plan-pill">
//               <span className="pulse-dot" />
//               Personal workspace
//             </span>

//             <button
//               className="icon-button"
//               onClick={() => setNotice("You are all caught up.")}
//               aria-label="Notifications"
//             >
//               <Bell size={17} />
//             </button>

//             <div className="header-avatar">
//               {displayName.slice(0, 1).toUpperCase()}
//             </div>
//           </div>
//         </header>

//         <div className="dashboard-content">
//           {/* Welcome section */}
//           <div className="welcome-row">
//             <div>
//               <div className="section-kicker">YOUR WORKSPACE</div>

//               <h1>
//                 Good to see you, {displayName.split(" ")[0]}.
//               </h1>

//               <p>What should we work on today?</p>
//             </div>

//             <button
//               className="button button-outline"
//               onClick={handleAddGithubRepo}
//               disabled={loadingRepos}
//             >
//               <Github size={16} />
//               {loadingRepos ? "Loading..." : "Connect repository"}
//             </button>
//           </div>

//           {/* Notifications */}
//           {notice && (
//             <div className="notice dashboard-notice">
//               <span>{notice}</span>

//               <button
//                 className="icon-button"
//                 onClick={() => setNotice("")}
//                 aria-label="Dismiss notice"
//               >
//                 <X size={15} />
//               </button>
//             </div>
//           )}

//           {/* Task composer */}
//           <section className="composer-card">
//             <div className="composer-top">
//               <div className="composer-icon">
//                 <Sparkles size={17} />
//               </div>

//               <div>
//                 <strong>Start a new task</strong>
//                 <p>
//                   Describe what you want your agent to build, fix, or explore.
//                 </p>
//               </div>
//             </div>

//             <textarea
//               value={prompt}
//               onChange={(event) => setPrompt(event.target.value)}
//               onKeyDown={(event) => {
//                 if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
//                   event.preventDefault();
//                   submit();
//                 }
//               }}
//               placeholder="e.g. Add a responsive pricing page to my app..."
//               rows={4}
//             />

            

//             {/* Selected repository */}
//             {/* {selectedRepo && (
//               <div className="mt-3 flex items-center justify-between rounded-lg border border-gray-700 p-3">
//                 <div className="flex min-w-0 items-center gap-2">
//                   <Github size={16} className="shrink-0" />

//                   <div className="min-w-0">
//                     <p className="truncate text-sm font-medium">
//                       {selectedRepo.fullName}
//                     </p>

//                     <p className="text-xs text-gray-400">
//                       {selectedRepo.private ? "Private" : "Public"} repository
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => setSelectedRepo(null)}
//                   aria-label="Remove repository"
//                   className="shrink-0"
//                 >
//                   <X size={15} />
//                 </button>
//               </div>
//             )} */}
//   {attachedRepos.length > 0 && (
//   <div className="mt-3 flex flex-wrap gap-2">
//     {attachedRepos.map((repo) => (
//       <div
//         key={repo.id}
//         className="flex items-center gap-2 rounded-lg border border-gray-700 px-3 py-2"
//       >
//         <Github size={15} />

//         <span className="text-sm">{repo.fullName}</span>

//         <button
//           type="button"
//           onClick={() =>
//             setAttachedRepos((previous) =>
//               previous.filter((item) => item.id !== repo.id)
//             )
//           }
//         >
//           <X size={14} />
//         </button>
//       </div>
//     ))}
//   </div>
// )}
//             {/* Attached files */}
//             {/* {attachedFiles.length > 0 && (
//               <div className="mt-3 space-y-2">
//                 {attachedFiles.map((file, index) => (
//                   <div
//                     key={`${file.name}-${index}`}
//                     className="flex items-center justify-between rounded-lg border border-gray-700 p-2"
//                   >
//                     <div className="flex min-w-0 items-center gap-2">
//                       <FileCode2 size={15} />

//                       <span className="truncate text-sm">
//                         {file.name}
//                       </span>

//                       <span className="shrink-0 text-xs text-gray-400">
//                         {(file.size / 1024).toFixed(1)} KB
//                       </span>
//                     </div>

//                     <button
//                       onClick={() => handleRemoveFile(index)}
//                       aria-label={`Remove ${file.name}`}
//                     >
//                       <X size={14} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )} */}
//       <div className="composer-tools">
//   <GithubRepoPicker onAttach={setAttachedRepos} />

//   <button
//     className="tool-button"
//     onClick={handleAttachFiles}
//   >
//     <Paperclip size={15} />
//     Attach files
//   </button>
// </div>
//             {/* Hidden file input */}
//             <input
//               ref={fileInputRef}
//               type="file"
//               multiple
//               className="hidden"
//               onChange={handleFileChange}
//             />

//             <div className="composer-footer">
//               <div className="composer-tools">
//                 <button
//                   className="tool-button"
//                   onClick={handleAddGithubRepo}
//                   disabled={loadingRepos}
//                 >
//                   <Github size={15} />
//                   {loadingRepos ? "Loading..." : "Add repository"}
//                 </button>

//                 <button
//                   className="tool-button"
//                   onClick={handleAttachFiles}
//                 >
//                   <Paperclip size={15} />
//                   Attach files
//                 </button>
//               </div>

//               <div className="composer-submit">
//                 <span>⌘ + Enter</span>

//                 <button
//                   className="send-button"
//                   disabled={!prompt.trim() || sending}
//                   onClick={submit}
//                 >
//                   {sending ? "Starting..." : "Start task"}
//                   <Send size={15} />
//                 </button>
//               </div>
//             </div>
//           </section>

//           {/* Repository picker modal */}
//           {showRepoPicker && (
//             <div
//               className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
//               onClick={(event) => {
//                 if (event.target === event.currentTarget) {
//                   setShowRepoPicker(false);
//                 }
//               }}
//             >
//               <div className="w-full max-w-lg rounded-xl border border-gray-700 bg-[#151515] p-5 text-white shadow-2xl">
//                 <div className="mb-4 flex items-center justify-between">
//                   <div>
//                     <h2 className="text-lg font-semibold">
//                       Select a repository
//                     </h2>

//                     <p className="mt-1 text-sm text-gray-400">
//                       Choose the codebase for your task.
//                     </p>
//                   </div>

//                   <button
//                     onClick={() => setShowRepoPicker(false)}
//                     aria-label="Close repository picker"
//                   >
//                     <X size={18} />
//                   </button>
//                 </div>

//                 {/* Repository search */}
//                 <div className="mb-4 flex items-center gap-2 rounded-lg border border-gray-700 px-3">
//                   <Search size={16} className="text-gray-400" />

//                   <input
//                     value={repoSearch}
//                     onChange={(event) => setRepoSearch(event.target.value)}
//                     placeholder="Search repositories..."
//                     className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
//                   />
//                 </div>

//                 {filteredRepositories.length === 0 ? (
//                   <div className="py-8 text-center">
//                     <Github
//                       size={28}
//                       className="mx-auto mb-3 text-gray-500"
//                     />

//                     <p className="text-sm text-gray-300">
//                       {repositories.length === 0
//                         ? "No repositories found."
//                         : "No matching repositories."}
//                     </p>

//                     <p className="mt-1 text-xs text-gray-500">
//                       Check the repository access granted to your GitHub App.
//                     </p>
//                   </div>
//                 ) : (
//                   <div className="max-h-80 space-y-2 overflow-y-auto">
//                     {filteredRepositories.map((repo) => (
//                       <button
//                         key={repo.id}
//                         onClick={() => handleSelectRepository(repo)}
//                         className="flex w-full items-center justify-between rounded-lg border border-gray-700 p-3 text-left transition hover:border-gray-500 hover:bg-gray-800"
//                       >
//                         <div className="min-w-0">
//                           <div className="truncate font-medium">
//                             {repo.fullName}
//                           </div>

//                           <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
//                             <span>
//                               {repo.private ? "Private" : "Public"}
//                             </span>

//                             <span>·</span>

//                             <GitBranch size={12} />

//                             <span>{repo.defaultBranch}</span>
//                           </div>

//                           {repo.description && (
//                             <p className="mt-1 truncate text-xs text-gray-500">
//                               {repo.description}
//                             </p>
//                           )}
//                         </div>

//                         <Github size={17} className="ml-3 shrink-0" />
//                       </button>
//                     ))}
//                   </div>
//                 )}

//                 <div className="mt-4 flex justify-between border-t border-gray-800 pt-4">
//                   <span className="text-xs text-gray-500">
//                     {repositories.length} repositories available
//                   </span>

//                   <button
//                     className="text-sm text-gray-300 hover:text-white"
//                     onClick={() => setShowRepoPicker(false)}
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Bottom dashboard panels */}
//           <div className="below-grid">
//             {/* Recent sessions */}
//             <section className="recent-panel">
//               <div className="panel-heading">
//                 <div>
//                   <h2>Recent sessions</h2>
//                   <p>Pick up where you left off.</p>
//                 </div>

//                 <button
//                   className="icon-button"
//                   onClick={() =>
//                     setNotice("Search sessions will be available soon.")
//                   }
//                   aria-label="Search sessions"
//                 >
//                   <Search size={17} />
//                 </button>
//               </div>

//               {sessions.slice(0, 4).map((session, index) => (
//                 <button
//                   className="recent-row"
//                   key={`recent-${session.title}-${index}`}
//                   onClick={() => {
//                     setActive(index);

//                     setSessions((previous) =>
//                       previous.map((item, itemIndex) => ({
//                         ...item,
//                         active: itemIndex === index,
//                       }))
//                     );
//                   }}
//                 >
//                   <span className="recent-icon">
//                     <Code2 size={16} />
//                   </span>

//                   <span className="recent-info">
//                     <strong>{session.title}</strong>

//                     <small>
//                       <Clock3 size={12} />
//                       {session.time}
//                     </small>
//                   </span>

//                   <ArrowUp size={15} />
//                 </button>
//               ))}
//             </section>

//             {/* Getting started */}
//             <section className="getting-started">
//               <div className="panel-heading">
//                 <div>
//                   <h2>Getting started</h2>
//                   <p>Set up your workspace.</p>
//                 </div>

//                 <BookOpen size={18} />
//               </div>

//               <div className="setup-progress">
//                 <span>Setup progress</span>
//                 <strong>{selectedRepo ? "3 of 3" : "1 of 3"}</strong>

//                 <div className="progress-track">
//                   <i
//                     style={{
//                       width: selectedRepo ? "100%" : "33.33%",
//                     }}
//                   />
//                 </div>
//               </div>

//               <div className="setup-step done">
//                 <span>
//                   <Check size={13} />
//                 </span>

//                 <div>
//                   <strong>Create your account</strong>
//                   <small>Your workspace is ready.</small>
//                 </div>
//               </div>

//               <div className={`setup-step ${selectedRepo ? "done" : ""}`}>
//                 <span>
//                   {selectedRepo ? <Check size={13} /> : "2"}
//                 </span>

//                 <div>
//                   <strong>Connect GitHub</strong>
//                   <small>
//                     {selectedRepo
//                       ? selectedRepo.fullName
//                       : "Give your agent access to repositories."}
//                   </small>
//                 </div>
//               </div>

//               <div className="setup-step">
//                 <span>3</span>

//                 <div>
//                   <strong>Start your first task</strong>
//                   <small>Describe a task in the composer.</small>
//                 </div>
//               </div>
//             </section>
//           </div>

//           {/* Footer */}
//           <div className="dashboard-foot">
//             <span>
//               <Sparkles size={13} />
//               Your coding workspace is ready.
//             </span>

//             <span>
//               <Command size={12} />
//               Shortcuts coming soon
//             </span>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }



import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";

import {
  Activity,
  ArrowUp,
  Bell,
  BookOpen,
  Check,
  CircleHelp,
  Clock3,
  Code2,
  Command,
  FolderGit2,
  Github,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreHorizontal,
  Paperclip,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  X,
  GitBranch,
  Loader2,
  LockKeyhole,
  Globe,
  File,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import Brand from "../components/Brand";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

type GithubRepository = {
  id: number;
  name: string;
  fullName: string;
  private: boolean;
  url: string;
  description: string | null;
  defaultBranch: string;
};

type Session = {
  title: string;
  time: string;
  active?: boolean;
};

const initialSessions: Session[] = [
  {
    title: "Build an onboarding flow",
    time: "12 min ago",
    active: true,
  },
  {
    title: "Fix mobile navigation issue",
    time: "Yesterday",
  },
  {
    title: "Review API error handling",
    time: "Yesterday",
  },
  {
    title: "Add dark mode support",
    time: "Mon",
  },
];

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export default function DashboardPage() {
  const { user, signOut } = useAuth();

  // Dashboard state
  const [sessions, setSessions] = useState<Session[]>(initialSessions);
  const [active, setActive] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [sending, setSending] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notice, setNotice] = useState("");

  // GitHub state
  const [repositories, setRepositories] = useState<GithubRepository[]>([]);
  const [selectedRepos, setSelectedRepos] = useState<GithubRepository[]>([]);
  const [showRepoPicker, setShowRepoPicker] = useState(false);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [repoSearch, setRepoSearch] = useState("");

  // File attachment state
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const email = user?.email || "Developer";

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    email.split("@")[0];

  // Handle GitHub callback redirect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("github") === "connected") {
      setNotice(
        "GitHub connected successfully. You can now select repositories."
      );

      // Remove callback query parameters without refreshing the page.
      window.history.replaceState(
        {},
        document.title,
        window.location.pathname
      );
    }

    if (params.get("github") === "error") {
      setNotice("GitHub connection failed. Please try again.");

      window.history.replaceState(
        {},
        document.title,
        window.location.pathname
      );
    }
  }, []);

  // Create local demo session
  const startSession = () => {
    setSessions((previous) => [
      { title: "New task", time: "Just now", active: true },
      ...previous.map((session) => ({
        ...session,
        active: false,
      })),
    ]);

    setActive(0);
    setPrompt("");
    setSelectedRepos([]);
    setAttachedFiles([]);

    setNotice(
      "New session created. Connect your agent backend to start execution."
    );
  };

  // Fetch repositories from YOUR backend.
  // Only redirect to GitHub if the app is not installed.
  const handleAddGithubRepo = async () => {
    try {
      setLoadingRepos(true);
      setNotice("");

      const response = await api.get("/github/repositories");

      const repos: GithubRepository[] =
        response.data.repositories || [];

      setRepositories(repos);
      setRepoSearch("");
      setShowRepoPicker(true);

      if (repos.length === 0) {
        setNotice(
          "No repositories found. Check your GitHub App installation permissions."
        );
      }
    } catch (error) {
      if (
        axios.isAxiosError(error) &&
        error.response?.status === 409
      ) {
        // GitHub has not been connected yet.
        try {
          const connectResponse = await api.post("/github/connect");

          const installUrl = connectResponse.data.installUrl;

          if (!installUrl) {
            throw new Error("GitHub installation URL was not returned.");
          }

          window.location.href = installUrl;
          return;
        } catch (connectError) {
          console.error("GitHub installation error:", connectError);
          setNotice("Could not start GitHub installation.");
        }
      } else if (
        axios.isAxiosError(error) &&
        error.response?.status === 401
      ) {
        setNotice("Please sign in again to connect GitHub.");
      } else {
        console.error("Repository fetch error:", error);
        setNotice("Could not load GitHub repositories.");
      }
    } finally {
      setLoadingRepos(false);
    }
  };

  // Search repositories
  const filteredRepositories = useMemo(() => {
    const search = repoSearch.trim().toLowerCase();

    if (!search) return repositories;

    return repositories.filter((repo) => {
      return (
        repo.fullName.toLowerCase().includes(search) ||
        repo.description?.toLowerCase().includes(search)
      );
    });
  }, [repositories, repoSearch]);

  // Toggle repository selection
  const toggleRepository = (repo: GithubRepository) => {
    setSelectedRepos((previous) => {
      const alreadySelected = previous.some(
        (item) => item.id === repo.id
      );

      if (alreadySelected) {
        return previous.filter((item) => item.id !== repo.id);
      }

      return [...previous, repo];
    });
  };

  const isRepositorySelected = (repoId: number) => {
    return selectedRepos.some((repo) => repo.id === repoId);
  };

  // Confirm repository selection
  const attachRepositories = () => {
    setShowRepoPicker(false);

    setNotice(
      `${selectedRepos.length} ${
        selectedRepos.length === 1 ? "repository" : "repositories"
      } attached to your task.`
    );
  };

  // Remove an attached repository
  const removeRepository = (repoId: number) => {
    setSelectedRepos((previous) =>
      previous.filter((repo) => repo.id !== repoId)
    );
  };

  // Open native file picker
  const handleAttachFiles = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || []);

    setAttachedFiles((previous) => [...previous, ...files]);

    // Allows selecting the same file again later.
    event.target.value = "";
  };

  const removeFile = (fileName: string, fileIndex: number) => {
    setAttachedFiles((previous) =>
      previous.filter(
        (file, index) =>
          !(file.name === fileName && index === fileIndex)
      )
    );
  };

  // Demo task submission.
  // Replace this with your actual POST /tasks endpoint when ready.
  const submit = async () => {
    if (!prompt.trim() || sending) return;

    const title =
      prompt.trim().length > 42
        ? `${prompt.trim().slice(0, 42)}…`
        : prompt.trim();

    setSending(true);

    try {
      // This is currently a local demo, not agent execution.
      // The actual API should receive:
      //
      // {
      //   prompt,
      //   repositoryIds: selectedRepos.map(repo => repo.id),
      //   files: attachedFiles
      // }
      //
      // Use FormData if you upload actual files.

      setSessions((previous) => [
        { title, time: "Just now", active: true },
        ...previous.map((session) => ({
          ...session,
          active: false,
        })),
      ]);

      setActive(0);

      setNotice(
        "Task added to this demo workspace. Connect your task API to execute the agent."
      );

      setPrompt("");
      setSelectedRepos([]);
      setAttachedFiles([]);
    } catch (error) {
      console.error(error);
      setNotice("Could not create task.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside
        className={`sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
        <div className="sidebar-head">
          <Brand />

          <button
            className="icon-button mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <button className="new-task" onClick={startSession}>
          <Plus size={17} />
          New task
          <span>⌘ K</span>
        </button>

        <div className="sidebar-section">
          <span className="sidebar-label">WORKSPACE</span>

          <button className="side-link selected">
            <LayoutDashboard size={16} />
            Overview
          </button>

          <button
            className="side-link"
            onClick={handleAddGithubRepo}
          >
            <FolderGit2 size={16} />
            Repositories
          </button>

          <button
            className="side-link"
            onClick={() =>
              setNotice("Activity feed is coming soon.")
            }
          >
            <Activity size={16} />
            Activity
          </button>
        </div>

        <div className="session-list">
          <div className="session-heading">
            <span className="sidebar-label">RECENT SESSIONS</span>

            <button
              className="icon-button"
              onClick={startSession}
            >
              <Plus size={15} />
            </button>
          </div>

          {sessions.map((session, index) => (
            <button
              key={`${session.title}-${index}`}
              className={`session-item ${
                active === index ? "session-active" : ""
              }`}
              onClick={() => {
                setActive(index);

                setSessions((previous) =>
                  previous.map((item, itemIndex) => ({
                    ...item,
                    active: itemIndex === index,
                  }))
                );
              }}
            >
              <span className="session-indicator" />

              <span className="session-text">
                <strong>{session.title}</strong>
                <small>{session.time}</small>
              </span>

              <MoreHorizontal size={15} />
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <button
            className="side-link"
            onClick={() => setNotice("Settings are coming soon.")}
          >
            <Settings size={16} />
            Settings
          </button>

          <button
            className="side-link"
            onClick={() => setNotice("Help center is coming soon.")}
          >
            <CircleHelp size={16} />
            Help & feedback
          </button>

          <div className="user-profile">
            <div className="user-avatar">
              {displayName.slice(0, 1).toUpperCase()}
            </div>

            <div className="user-meta">
              <strong>{displayName}</strong>
              <small>{email}</small>
            </div>

            <button
              className="icon-button"
              title="Sign out"
              onClick={() =>
                signOut().catch((error) =>
                  setNotice(error.message)
                )
              }
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="sidebar-scrim"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        />
      )}

      {/* MAIN DASHBOARD */}
      <main className="dashboard-main">
        <header className="dash-header">
          <div className="dash-header-left">
            <button
              className="icon-button mobile-menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={19} />
            </button>

            <span className="breadcrumb">
              Workspace <span>/</span> Overview
            </span>
          </div>

          <div className="dash-header-right">
            <span className="plan-pill">
              <span className="pulse-dot" />
              Personal workspace
            </span>

            <button
              className="icon-button"
              onClick={() => setNotice("You are all caught up.")}
            >
              <Bell size={17} />
            </button>

            <div className="header-avatar">
              {displayName.slice(0, 1).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {/* WELCOME */}
          <div className="welcome-row">
            <div>
              <div className="section-kicker">YOUR WORKSPACE</div>

              <h1>
                Good to see you, {displayName.split(" ")[0]}.
              </h1>

              <p>What should we work on today?</p>
            </div>

            <button
              className="button button-outline"
              onClick={handleAddGithubRepo}
              disabled={loadingRepos}
            >
              {loadingRepos ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Github size={16} />
              )}
              {loadingRepos ? "Loading..." : "Connect repository"}
            </button>
          </div>

          {/* NOTICE */}
          {notice && (
            <div className="notice dashboard-notice">
              <span>{notice}</span>

              <button
                className="icon-button"
                onClick={() => setNotice("")}
              >
                <X size={15} />
              </button>
            </div>
          )}

          {/* TASK COMPOSER */}
          <section className="composer-card">
            <div className="composer-top">
              <div className="composer-icon">
                <Sparkles size={17} />
              </div>

              <div>
                <strong>Start a new task</strong>
                <p>
                  Describe what you want Devin to build, fix, or explore.
                </p>
              </div>
            </div>

            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  (event.metaKey || event.ctrlKey)
                ) {
                  event.preventDefault();
                  submit();
                }
              }}
              placeholder="e.g. Add a responsive pricing page to my app..."
              rows={4}
            />

            {/* ATTACHED REPOSITORIES */}
            {selectedRepos.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedRepos.map((repo) => (
                  <div
                    key={repo.id}
                    className="flex items-center gap-2 rounded-lg border border-gray-700 px-3 py-2"
                  >
                    <Github size={15} />

                    <span className="text-sm">
                      {repo.fullName}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeRepository(repo.id)}
                      aria-label={`Remove ${repo.fullName}`}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* ATTACHED FILES */}
            {attachedFiles.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {attachedFiles.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center gap-2 rounded-lg border border-gray-700 px-3 py-2"
                  >
                    <File size={14} />

                    <span className="max-w-40 truncate text-sm">
                      {file.name}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeFile(file.name, index)}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Hidden native file input */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />

            <div className="composer-footer">
              <div className="composer-tools">
                {/* IMPORTANT: This fetches repositories from your backend.
                    It does not redirect to GitHub when already connected. */}
                <button
                  type="button"
                  className="tool-button"
                  onClick={handleAddGithubRepo}
                  disabled={loadingRepos}
                >
                  {loadingRepos ? (
                    <Loader2
                      size={15}
                      className="animate-spin"
                    />
                  ) : (
                    <Github size={15} />
                  )}

                  {loadingRepos ? "Loading..." : "Add repository"}
                </button>

                {/* File attachment is independent of GitHub */}
                <button
                  type="button"
                  className="tool-button"
                  onClick={handleAttachFiles}
                >
                  <Paperclip size={15} />
                  Attach files
                </button>
              </div>

              <div className="composer-submit">
                <span>⌘ + Enter</span>

                <button
                  className="send-button"
                  disabled={!prompt.trim() || sending}
                  onClick={submit}
                >
                  {sending ? "Starting..." : "Start task"}
                  <Send size={15} />
                </button>
              </div>
            </div>
          </section>

          {/* REPOSITORY PICKER MODAL */}
          {showRepoPicker && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  setShowRepoPicker(false);
                }
              }}
            >
              <div className="w-full max-w-lg rounded-xl border border-gray-700 bg-[#151515] p-5 text-white shadow-2xl">
                {/* Modal header */}
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">
                      Attach repositories
                    </h2>

                    <p className="mt-1 text-sm text-gray-400">
                      Select repositories for this task.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowRepoPicker(false)}
                  >
                    <X size={19} />
                  </button>
                </div>

                {/* Search */}
                <div className="mb-4 flex items-center gap-2 rounded-lg border border-gray-700 px-3">
                  <Search
                    size={16}
                    className="text-gray-400"
                  />

                  <input
                    value={repoSearch}
                    onChange={(event) =>
                      setRepoSearch(event.target.value)
                    }
                    placeholder="Search repositories..."
                    className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-gray-500"
                  />
                </div>

                {/* Repository list */}
                <div className="max-h-80 space-y-2 overflow-y-auto">
                  {filteredRepositories.length === 0 ? (
                    <div className="py-8 text-center">
                      <Github
                        size={25}
                        className="mx-auto mb-2 text-gray-500"
                      />

                      <p className="text-sm text-gray-300">
                        No repositories found.
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Try another search or check your GitHub App permissions.
                      </p>
                    </div>
                  ) : (
                    filteredRepositories.map((repo) => {
                      const selected = isRepositorySelected(repo.id);

                      return (
                        <button
                          type="button"
                          key={repo.id}
                          onClick={() => toggleRepository(repo)}
                          className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition ${
                            selected
                              ? "border-blue-500 bg-blue-500/10"
                              : "border-gray-700 hover:bg-gray-800"
                          }`}
                        >
                          {/* Selection checkbox */}
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                              selected
                                ? "border-blue-500 bg-blue-500"
                                : "border-gray-600"
                            }`}
                          >
                            {selected && <Check size={13} />}
                          </span>

                          <Github
                            size={17}
                            className="shrink-0"
                          />

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">
                              {repo.fullName}
                            </p>

                            <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                              {repo.private ? (
                                <>
                                  <LockKeyhole size={12} />
                                  <span>Private</span>
                                </>
                              ) : (
                                <>
                                  <Globe size={12} />
                                  <span>Public</span>
                                </>
                              )}

                              <span>·</span>

                              <GitBranch size={12} />

                              <span>{repo.defaultBranch}</span>
                            </div>

                            {repo.description && (
                              <p className="mt-1 truncate text-xs text-gray-500">
                                {repo.description}
                              </p>
                            )}
                          </div>

                          {selected && (
                            <Check
                              size={17}
                              className="text-blue-400"
                            />
                          )}
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Modal footer */}
                <div className="mt-4 flex items-center justify-between border-t border-gray-800 pt-4">
                  <span className="text-xs text-gray-400">
                    {selectedRepos.length} selected
                  </span>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowRepoPicker(false)}
                      className="rounded-lg px-3 py-2 text-sm text-gray-300 hover:bg-gray-800"
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      disabled={selectedRepos.length === 0}
                      onClick={attachRepositories}
                      className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Attach selected
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* BELOW GRID */}
          <div className="below-grid">
            <section className="recent-panel">
              <div className="panel-heading">
                <div>
                  <h2>Recent sessions</h2>
                  <p>Pick up where you left off.</p>
                </div>

                <button
                  className="icon-button"
                  onClick={() =>
                    setNotice("Search sessions will be available soon.")
                  }
                >
                  <Search size={17} />
                </button>
              </div>

              {sessions.slice(0, 4).map((session, index) => (
                <button
                  className="recent-row"
                  key={`recent-${session.title}-${index}`}
                  onClick={() => {
                    setActive(index);

                    setSessions((previous) =>
                      previous.map((item, itemIndex) => ({
                        ...item,
                        active: itemIndex === index,
                      }))
                    );
                  }}
                >
                  <span className="recent-icon">
                    <Code2 size={16} />
                  </span>

                  <span className="recent-info">
                    <strong>{session.title}</strong>

                    <small>
                      <Clock3 size={12} />
                      {session.time}
                    </small>
                  </span>

                  <ArrowUp size={15} />
                </button>
              ))}
            </section>

            {/* GETTING STARTED */}
            <section className="getting-started">
              <div className="panel-heading">
                <div>
                  <h2>Getting started</h2>
                  <p>Set up your workspace.</p>
                </div>

                <BookOpen size={18} />
              </div>

              <div className="setup-progress">
                <span>Setup progress</span>

                <strong>
                  {selectedRepos.length > 0 ? "2 of 3" : "1 of 3"}
                </strong>

                <div className="progress-track">
                  <i
                    style={{
                      width: selectedRepos.length > 0 ? "66.66%" : "33.33%",
                    }}
                  />
                </div>
              </div>

              <div className="setup-step done">
                <span>
                  <Check size={13} />
                </span>

                <div>
                  <strong>Create your account</strong>
                  <small>Your workspace is ready.</small>
                </div>
              </div>

              <div
                className={`setup-step ${
                  selectedRepos.length > 0 ? "done" : ""
                }`}
              >
                <span>
                  {selectedRepos.length > 0 ? (
                    <Check size={13} />
                  ) : (
                    "2"
                  )}
                </span>

                <div>
                  <strong>Connect GitHub</strong>
                  <small>
                    {selectedRepos.length > 0
                      ? `${selectedRepos.length} repositories selected.`
                      : "Give Devin access to your repositories."}
                  </small>
                </div>
              </div>

              <div className="setup-step">
                <span>3</span>

                <div>
                  <strong>Start your first task</strong>
                  <small>
                    Describe a task in the composer.
                  </small>
                </div>
              </div>
            </section>
          </div>

          {/* FOOTER */}
          <div className="dashboard-foot">
            <span>
              <Sparkles size={13} />
              Devin is ready for your next task.
            </span>

            <span>
              <Command size={12} />
              Shortcuts coming soon
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
