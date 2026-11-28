// // import { useState } from "react";
// // import { Link } from "react-router-dom";
// // import TopNav from "../components/TopNav";
// // import TextField from "../components/TextField";
// // import SelectField from "../components/SelectField";
// // import { getUser, updateProfile } from "../api/auth";
// // import { onlyProblems, validateName } from "../utils/validators";

// // // Same choices as the Sign up page. Keep both lists the same.
// // const classes = ["Class 11", "Class 12"];
// // const streams = ["Science", "Commerce", "Humanities"];

// // // Browser memory key: AskPage can read this to know if Buddy should speak answers
// // const SPEAK_KEY = "askbuddy_speak_answers";

// // const noteColor = { "": "text-muted", ok: "font-semibold text-mint-ink", bad: "font-semibold text-red-700" };

// // function Note({ note }) {
// //     return (
// //         <p role="status" className={`mt-2 min-h-6 text-sm ${noteColor[note.kind]}`}>
// //             {note.text}
// //         </p>
// //     );
// // }

// // // One white card with a round icon, a title and a short line, same look as Settings
// // function Card({ icon, bg, ink, title, desc, children, className = "" }) {
// //     return (
// //         <section className={`rounded-2xl border-2 border-line bg-white p-6 shadow-sm ${className}`}>
// //             <div className="flex items-center gap-5">
// //                 <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl ${bg} ${ink}`}>
// //                     {icon}
// //                 </span>
// //                 <div className="flex flex-col gap-1">
// //                     <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
// //                     <p className="text-base text-muted">{desc}</p>
// //                 </div>
// //             </div>
// //             {children}
// //         </section>
// //     );
// // }

// // // Small tile on the colourful banner
// // function Stat({ label, value }) {
// //     return (
// //         <div className="min-w-[110px] rounded-2xl bg-white/15 px-5 py-3 text-white">
// //             <p className="text-xs font-semibold uppercase tracking-wide text-white/80">{label}</p>
// //             <p className="mt-1 font-display text-xl font-bold">{value}</p>
// //         </div>
// //     );
// // }

// // const primaryBtn =
// //     "rounded-full bg-primary px-6 py-3 font-display font-bold text-white shadow-md transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60";
// // const ghostBtn =
// //     "rounded-full border-2 border-primary px-5 py-2 text-center font-bold text-primary transition hover:bg-primary-soft";

// // // "Shravani Pilane" -> "SP"
// // function initialsOf(name) {
// //     const parts = (name || "").trim().split(/\s+/).filter(Boolean);
// //     if (parts.length === 0) return "🙂";
// //     return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
// // }

// // function readSpeakPref() {
// //     try {
// //         return localStorage.getItem(SPEAK_KEY) !== "off"; // on by default
// //     } catch {
// //         return true;
// //     }
// // }

// // export default function Profile() {
// //     const [user, setUser] = useState(() => getUser() || {});

// //     // The backend sends class_level; older saved sessions may use studentClass
// //     const savedClass = user.class_level || user.studentClass || "";

// //     const [form, setForm] = useState({
// //         name: user.name || "",
// //         studentClass: savedClass,
// //         stream: user.stream || "",
// //     });
// //     const [touched, setTouched] = useState({});
// //     const [submitted, setSubmitted] = useState(false);
// //     const [saving, setSaving] = useState(false);
// //     const [note, setNote] = useState({ text: "", kind: "" });

// //     const [speak, setSpeak] = useState(readSpeakPref);

// //     const problems = onlyProblems({
// //         name: validateName(form.name),
// //         studentClass: form.studentClass ? "" : "Please choose your class.",
// //         stream: form.stream ? "" : "Please choose your stream.",
// //     });
// //     const errorFor = (field) => (touched[field] || submitted ? problems[field] : undefined);

// //     const fieldProps = (field) => ({
// //         value: form[field],
// //         onChange: (event) => {
// //             setForm({ ...form, [field]: event.target.value });
// //             setNote({ text: "", kind: "" });
// //         },
// //         onBlur: () => setTouched({ ...touched, [field]: true }),
// //         error: errorFor(field),
// //     });

// //     const changed =
// //         form.name.trim() !== (user.name || "") || form.studentClass !== savedClass || form.stream !== (user.stream || "");

// //     async function handleSave(event) {
// //         event.preventDefault();
// //         setSubmitted(true);

// //         const firstProblem = Object.keys(problems)[0];
// //         if (firstProblem) {
// //             document.getElementById(firstProblem)?.focus();
// //             return;
// //         }

// //         setSaving(true);
// //         try {
// //             const updated = await updateProfile({
// //                 name: form.name.trim(),
// //                 studentClass: form.studentClass,
// //                 stream: form.stream,
// //             });
// //             setUser(updated);
// //             setNote({ text: "Saved! Your profile is up to date. 🎉", kind: "ok" });
// //         } catch (error) {
// //             setNote({ text: error.message, kind: "bad" });
// //         } finally {
// //             setSaving(false);
// //         }
// //     }

// //     function toggleSpeak() {
// //         const next = !speak;
// //         setSpeak(next);
// //         try {
// //             localStorage.setItem(SPEAK_KEY, next ? "on" : "off");
// //         } catch {
// //             /* storage blocked: the switch still works for this visit */
// //         }
// //     }

// //     return (
// //         <div className="min-h-screen w-full bg-surface">
// //             <TopNav />

// //             <div className="relative overflow-hidden bg-gradient-to-b from-primary-soft via-surface to-surface px-6 pb-12 pt-24 sm:px-10 sm:pt-28">
// //                 <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 rounded-full bg-coral/10" />

// //                 <div className="relative flex w-full flex-col gap-6 motion-safe:animate-fade-up">
// //                     <Link to="/hub" className="font-semibold text-muted hover:text-primary">
// //                         ← Back to Hub
// //                     </Link>

// //                     {/* Colourful banner: who you are */}
// //                     <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dark p-6 shadow-md sm:p-8">
// //                         <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-coral/30" />
// //                         <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 h-52 w-52 rounded-full bg-amber/20" />

// //                         <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
// //                             <span
// //                                 aria-hidden="true"
// //                                 className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber to-coral font-display text-4xl font-extrabold text-white shadow-lg ring-4 ring-white/40"
// //                             >
// //                                 {initialsOf(user.name)}
// //                             </span>

// //                             <div className="min-w-0">
// //                                 <p className="text-sm font-semibold uppercase tracking-wide text-white/80">My profile</p>
// //                                 <h1 className="truncate font-display text-3xl font-extrabold text-white sm:text-4xl">
// //                                     {user.name || "Student"}
// //                                 </h1>
// //                                 <p className="mt-1 truncate text-white/90">{user.email || "No email saved"}</p>
// //                             </div>

// //                             <div className="flex flex-wrap gap-3 md:ml-auto">
// //                                 <Stat label="Class" value={savedClass || "—"} />
// //                                 <Stat label="Stream" value={user.stream || "—"} />
// //                                 <Stat label="Buddy voice" value={speak ? "On 🔊" : "Off 🔇"} />
// //                             </div>
// //                         </div>
// //                     </section>

// //                     <div className="grid items-start gap-6 lg:grid-cols-3">
// //                         {/* Edit details (wide) */}
// //                         <Card
// //                             icon="✏️"
// //                             bg="bg-amber-soft"
// //                             ink="text-amber-ink"
// //                             title="Your details"
// //                             desc="Changing class or stream updates the books Buddy suggests."
// //                             className="lg:col-span-2"
// //                         >
// //                             <form onSubmit={handleSave} noValidate className="mt-5 flex flex-col gap-5 border-t-2 border-line pt-5">
// //                                 <TextField
// //                                     label="Full name"
// //                                     id="name"
// //                                     autoComplete="name"
// //                                     placeholder="Your name"
// //                                     {...fieldProps("name")}
// //                                 />

// //                                 <div className="grid gap-5 sm:grid-cols-2">
// //                                     <SelectField label="Class" id="studentClass" options={classes} {...fieldProps("studentClass")} />
// //                                     <SelectField label="Stream" id="stream" options={streams} {...fieldProps("stream")} />
// //                                 </div>

// //                                 <div>
// //                                     <button type="submit" disabled={saving || !changed} className={primaryBtn}>
// //                                         {saving ? "Saving..." : "Save changes"}
// //                                     </button>
// //                                     <Note note={note} />
// //                                 </div>
// //                             </form>
// //                         </Card>

// //                         {/* Right column: voice + shortcuts */}
// //                         <div className="flex flex-col gap-6">
// //                             <Card icon="🗣️" bg="bg-mint-soft" ink="text-mint-ink" title="Buddy's voice" desc="Read answers out loud?">
// //                                 <div className="mt-5 flex items-center justify-between gap-4 border-t-2 border-line pt-5">
// //                                     <span id="speak-label" className="font-display text-lg font-bold text-ink">
// //                                         {speak ? "Buddy speaks answers" : "Text answers only"}
// //                                     </span>
// //                                     <button
// //                                         type="button"
// //                                         role="switch"
// //                                         aria-checked={speak}
// //                                         aria-labelledby="speak-label"
// //                                         onClick={toggleSpeak}
// //                                         className={`relative h-8 w-14 shrink-0 rounded-full transition ${speak ? "bg-primary" : "bg-line-strong"}`}
// //                                     >
// //                                         <span
// //                                             className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${speak ? "left-7" : "left-1"}`}
// //                                         />
// //                                     </button>
// //                                 </div>
// //                             </Card>

// //                             <Card icon="🚀" bg="bg-coral-soft" ink="text-coral-ink" title="Jump to" desc="Where next?">
// //                                 <div className="mt-5 flex flex-col gap-3 border-t-2 border-line pt-5">
// //                                     <Link to="/ask" className={ghostBtn}>💬 Ask Buddy</Link>
// //                                     <Link to="/history" className={ghostBtn}>🕑 Chat history</Link>
// //                                     <Link to="/qr" className={ghostBtn}>📷 Scan a QR</Link>
// //                                     <Link to="/settings" className={ghostBtn}>⚙️ Settings</Link>
// //                                 </div>
// //                             </Card>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // }

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import TopNav from "../components/TopNav";
// import TextField from "../components/TextField";
// import SelectField from "../components/SelectField";
// import { changePassword, getUser, updateProfile } from "../api/auth";
// import { onlyProblems, validateEmail, validateName, validateNewPassword } from "../utils/validators";

// // The emoji for the Hub button at the top. Change it here to match your Hub.
// const HUB_ICON = "🏠";

// // Same choices as the Sign up page. Keep both lists the same.
// const classes = ["Class 11", "Class 12"];
// const streams = ["Science", "Commerce", "Humanities"];

// // Browser memory key: AskPage can read this to know if Buddy should speak answers
// const SPEAK_KEY = "askbuddy_speak_answers";

// const noteColor = { "": "text-muted", ok: "font-semibold text-mint-ink", bad: "font-semibold text-red-700" };

// function Note({ note }) {
//     return (
//         <p role="status" className={`mt-2 min-h-6 text-sm ${noteColor[note.kind]}`}>
//             {note.text}
//         </p>
//     );
// }

// // One white card with a round icon, a title and a short line, same look as Settings
// function Card({ icon, bg, ink, title, desc, children, className = "" }) {
//     return (
//         <section className={`rounded-2xl border-2 border-line bg-white p-6 shadow-sm ${className}`}>
//             <div className="flex items-center gap-5">
//                 <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl ${bg} ${ink}`}>
//                     {icon}
//                 </span>
//                 <div className="flex flex-col gap-1">
//                     <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
//                     <p className="text-base text-muted">{desc}</p>
//                 </div>
//             </div>
//             {children}
//         </section>
//     );
// }

// // Small tile on the colourful banner
// function Stat({ label, value }) {
//     return (
//         <div className="min-w-[110px] rounded-2xl bg-white/15 px-5 py-3 text-white">
//             <p className="text-xs font-semibold uppercase tracking-wide text-white/80">{label}</p>
//             <p className="mt-1 font-display text-xl font-bold">{value}</p>
//         </div>
//     );
// }

// const primaryBtn =
//     "rounded-full bg-primary px-6 py-3 font-display font-bold text-white shadow-md transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60";
// const ghostBtn =
//     "rounded-full border-2 border-primary px-5 py-2 text-center font-bold text-primary transition hover:bg-primary-soft";

// // "Shravani Pilane" -> "SP"
// function initialsOf(name) {
//     const parts = (name || "").trim().split(/\s+/).filter(Boolean);
//     if (parts.length === 0) return "🙂";
//     return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
// }

// function readSpeakPref() {
//     try {
//         return localStorage.getItem(SPEAK_KEY) !== "off"; // on by default
//     } catch {
//         return true;
//     }
// }

// export default function Profile() {
//     const [user, setUser] = useState(() => getUser() || {});

//     // The backend sends class_level; older saved sessions may use studentClass
//     const savedClass = user.class_level || user.studentClass || "";

//     // ---------- Your details ----------
//     const [form, setForm] = useState({
//         name: user.name || "",
//         email: user.email || "",
//         studentClass: savedClass,
//         stream: user.stream || "",
//     });
//     const [touched, setTouched] = useState({});
//     const [submitted, setSubmitted] = useState(false);
//     const [saving, setSaving] = useState(false);
//     const [note, setNote] = useState({ text: "", kind: "" });

//     const problems = onlyProblems({
//         name: validateName(form.name),
//         email: validateEmail(form.email),
//         studentClass: form.studentClass ? "" : "Please choose your class.",
//         stream: form.stream ? "" : "Please choose your stream.",
//     });
//     const errorFor = (field) => (touched[field] || submitted ? problems[field] : undefined);

//     const fieldProps = (field) => ({
//         value: form[field],
//         onChange: (event) => {
//             setForm({ ...form, [field]: event.target.value });
//             setNote({ text: "", kind: "" });
//         },
//         onBlur: () => setTouched({ ...touched, [field]: true }),
//         error: errorFor(field),
//     });

//     const changed =
//         form.name.trim() !== (user.name || "") ||
//         form.email.trim().toLowerCase() !== (user.email || "").toLowerCase() ||
//         form.studentClass !== savedClass ||
//         form.stream !== (user.stream || "");

//     async function handleSave(event) {
//         event.preventDefault();
//         setSubmitted(true);

//         const firstProblem = Object.keys(problems)[0];
//         if (firstProblem) {
//             document.getElementById(firstProblem)?.focus();
//             return;
//         }

//         setSaving(true);
//         try {
//             const updated = await updateProfile({
//                 name: form.name.trim(),
//                 email: form.email.trim().toLowerCase(),
//                 studentClass: form.studentClass,
//                 stream: form.stream,
//             });
//             setUser(updated);
//             setNote({ text: "Saved! Your profile is up to date. 🎉", kind: "ok" });
//         } catch (error) {
//             setNote({ text: error.message, kind: "bad" });
//         } finally {
//             setSaving(false);
//         }
//     }

//     // ---------- Change password ----------
//     const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
//     const [pwTouched, setPwTouched] = useState({});
//     const [pwSubmitted, setPwSubmitted] = useState(false);
//     const [pwSaving, setPwSaving] = useState(false);
//     const [pwNote, setPwNote] = useState({ text: "", kind: "" });

//     let confirmMessage = "";
//     if (!pw.confirm) confirmMessage = "Please type the new password again.";
//     else if (pw.confirm !== pw.next) confirmMessage = "The two passwords do not match.";

//     const pwProblems = onlyProblems({
//         currentPassword: pw.current ? "" : "Please type your current password.",
//         newPassword: validateNewPassword(pw.next),
//         confirmPassword: confirmMessage,
//     });
//     const pwErrorFor = (id) => (pwTouched[id] || pwSubmitted ? pwProblems[id] : undefined);

//     const pwFieldProps = (key, id) => ({
//         id,
//         value: pw[key],
//         onChange: (event) => {
//             setPw({ ...pw, [key]: event.target.value });
//             setPwNote({ text: "", kind: "" });
//         },
//         onBlur: () => setPwTouched({ ...pwTouched, [id]: true }),
//         error: pwErrorFor(id),
//     });

//     async function handlePassword(event) {
//         event.preventDefault();
//         setPwSubmitted(true);

//         const firstProblem = Object.keys(pwProblems)[0];
//         if (firstProblem) {
//             document.getElementById(firstProblem)?.focus();
//             return;
//         }

//         setPwSaving(true);
//         try {
//             await changePassword({ currentPassword: pw.current, newPassword: pw.next });
//             setPw({ current: "", next: "", confirm: "" });
//             setPwTouched({});
//             setPwSubmitted(false);
//             setPwNote({ text: "Password changed. Use it the next time you log in. 🔒", kind: "ok" });
//         } catch (error) {
//             setPwNote({ text: error.message, kind: "bad" });
//         } finally {
//             setPwSaving(false);
//         }
//     }

//     // ---------- Buddy's voice ----------
//     const [speak, setSpeak] = useState(readSpeakPref);

//     function toggleSpeak() {
//         const next = !speak;
//         setSpeak(next);
//         try {
//             localStorage.setItem(SPEAK_KEY, next ? "on" : "off");
//         } catch {
//             /* storage blocked: the switch still works for this visit */
//         }
//     }

//     return (
//         <div className="min-h-screen w-full bg-surface">
//             <TopNav />

//             <div className="relative overflow-hidden bg-gradient-to-b from-primary-soft via-surface to-surface px-6 pb-12 pt-24 sm:px-10 sm:pt-28">
//                 <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 rounded-full bg-coral/10" />

//                 <div className="relative flex w-full flex-col gap-6 motion-safe:animate-fade-up">
//                     {/* Hub button (emoji only) + big page title */}
//                     <div className="flex items-center gap-4">
//                         <Link
//                             to="/hub"
//                             aria-label="Back to Hub"
//                             title="Back to Hub"
//                             className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-line bg-white text-3xl shadow-sm transition hover:border-primary hover:bg-primary-soft"
//                         >
//                             <span aria-hidden="true">{HUB_ICON}</span>
//                         </Link>
//                         <h1 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">My Profile</h1>
//                     </div>

//                     {/* Colourful banner: who you are */}
//                     <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dark p-6 shadow-md sm:p-8">
//                         <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-coral/30" />
//                         <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 h-52 w-52 rounded-full bg-amber/20" />

//                         <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
//                             <span
//                                 aria-hidden="true"
//                                 className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber to-coral font-display text-4xl font-extrabold text-white shadow-lg ring-4 ring-white/40"
//                             >
//                                 {initialsOf(user.name)}
//                             </span>

//                             <div className="min-w-0">
//                                 <h2 className="truncate font-display text-3xl font-extrabold text-white sm:text-4xl">
//                                     {user.name || "Student"}
//                                 </h2>
//                                 <p className="mt-1 truncate text-white/90">{user.email || "No email saved"}</p>
//                             </div>

//                             <div className="flex flex-wrap gap-3 md:ml-auto">
//                                 <Stat label="Class" value={savedClass || "—"} />
//                                 <Stat label="Stream" value={user.stream || "—"} />
//                                 <Stat label="Buddy voice" value={speak ? "On 🔊" : "Off 🔇"} />
//                             </div>
//                         </div>
//                     </section>

//                     <div className="grid items-start gap-6 lg:grid-cols-3">
//                         {/* Left (wide): details + password */}
//                         <div className="flex flex-col gap-6 lg:col-span-2">
//                             <Card
//                                 icon="✏️"
//                                 bg="bg-amber-soft"
//                                 ink="text-amber-ink"
//                                 title="Your details"
//                                 desc="Changing class or stream updates the books Buddy suggests."
//                             >
//                                 <form onSubmit={handleSave} noValidate className="mt-5 flex flex-col gap-5 border-t-2 border-line pt-5">
//                                     <div className="grid gap-5 sm:grid-cols-2">
//                                         <TextField
//                                             label="Full name"
//                                             id="name"
//                                             autoComplete="name"
//                                             placeholder="Your name"
//                                             {...fieldProps("name")}
//                                         />
//                                         <TextField
//                                             label="Email"
//                                             id="email"
//                                             type="email"
//                                             autoComplete="email"
//                                             placeholder="you@example.com"
//                                             {...fieldProps("email")}
//                                         />
//                                     </div>

//                                     <div className="grid gap-5 sm:grid-cols-2">
//                                         <SelectField label="Class" id="studentClass" options={classes} {...fieldProps("studentClass")} />
//                                         <SelectField label="Stream" id="stream" options={streams} {...fieldProps("stream")} />
//                                     </div>

//                                     <div>
//                                         <button type="submit" disabled={saving || !changed} className={primaryBtn}>
//                                             {saving ? "Saving..." : "Save changes"}
//                                         </button>
//                                         <Note note={note} />
//                                     </div>
//                                 </form>
//                             </Card>

//                             <Card
//                                 icon="🔒"
//                                 bg="bg-primary-soft"
//                                 ink="text-primary-dark"
//                                 title="Change password"
//                                 desc="Pick a new password that only you know."
//                             >
//                                 <form onSubmit={handlePassword} noValidate className="mt-5 flex flex-col gap-5 border-t-2 border-line pt-5">
//                                     <TextField
//                                         label="Current password"
//                                         type="password"
//                                         autoComplete="current-password"
//                                         placeholder="Your current password"
//                                         {...pwFieldProps("current", "currentPassword")}
//                                     />

//                                     <div className="grid gap-5 sm:grid-cols-2">
//                                         <TextField
//                                             label="New password"
//                                             type="password"
//                                             autoComplete="new-password"
//                                             placeholder="8+ characters with a letter and a number"
//                                             {...pwFieldProps("next", "newPassword")}
//                                         />
//                                         <TextField
//                                             label="Confirm new password"
//                                             type="password"
//                                             autoComplete="new-password"
//                                             placeholder="Type the new password again"
//                                             {...pwFieldProps("confirm", "confirmPassword")}
//                                         />
//                                     </div>

//                                     <div>
//                                         <button type="submit" disabled={pwSaving} className={primaryBtn}>
//                                             {pwSaving ? "Changing..." : "Change password"}
//                                         </button>
//                                         <Note note={pwNote} />
//                                     </div>
//                                 </form>
//                             </Card>
//                         </div>

//                         {/* Right column: voice + shortcuts */}
//                         <div className="flex flex-col gap-6">
//                             <Card icon="🗣️" bg="bg-mint-soft" ink="text-mint-ink" title="Buddy's voice" desc="Read answers out loud?">
//                                 <div className="mt-5 flex items-center justify-between gap-4 border-t-2 border-line pt-5">
//                                     <span id="speak-label" className="font-display text-lg font-bold text-ink">
//                                         {speak ? "Buddy speaks answers" : "Text answers only"}
//                                     </span>
//                                     <button
//                                         type="button"
//                                         role="switch"
//                                         aria-checked={speak}
//                                         aria-labelledby="speak-label"
//                                         onClick={toggleSpeak}
//                                         className={`relative h-8 w-14 shrink-0 rounded-full transition ${speak ? "bg-primary" : "bg-line-strong"}`}
//                                     >
//                                         <span
//                                             className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${speak ? "left-7" : "left-1"}`}
//                                         />
//                                     </button>
//                                 </div>
//                             </Card>

//                             <Card icon="🚀" bg="bg-coral-soft" ink="text-coral-ink" title="Jump to" desc="Where next?">
//                                 <div className="mt-5 flex flex-col gap-3 border-t-2 border-line pt-5">
//                                     <Link to="/ask" className={ghostBtn}>💬 Ask Buddy</Link>
//                                     <Link to="/history" className={ghostBtn}>🕑 Chat history</Link>
//                                     <Link to="/qr" className={ghostBtn}>📷 Scan a QR</Link>
//                                     <Link to="/settings" className={ghostBtn}>⚙️ Settings</Link>
//                                 </div>
//                             </Card>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }



import { useState } from "react";
import { Link } from "react-router-dom";
import TopNav from "../components/TopNav";
import TextField from "../components/TextField";
import SelectField from "../components/SelectField";
import { getUser, updateProfile, changePassword } from "../api/auth";
import { onlyProblems, validateEmail, validateName, validateNewPassword } from "../utils/validators";

// Same choices as the Sign up page. Keep both lists the same.
const classes = ["Class 11", "Class 12"];
const streams = ["Science", "Commerce", "Humanities"];

// The little icon for the Hub. Change this one character if your Hub uses another emoji.
const HUB_ICON = "🏠";

// Browser memory key: AskPage can read this to know if Buddy should speak answers
const SPEAK_KEY = "askbuddy_speak_answers";

const noteColor = { "": "text-muted", ok: "font-semibold text-mint-ink", bad: "font-semibold text-red-700" };

function Note({ note }) {
    return (
        <p role="status" className={`mt-2 min-h-6 text-sm ${noteColor[note.kind]}`}>
            {note.text}
        </p>
    );
}

// One white card with a round icon, a title and a short line, same look as Settings
function Card({ icon, bg, ink, title, desc, children, className = "" }) {
    return (
        <section className={`rounded-2xl border-2 border-line bg-white p-6 shadow-sm ${className}`}>
            <div className="flex items-center gap-5">
                <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl ${bg} ${ink}`}>
                    {icon}
                </span>
                <div className="flex flex-col gap-1">
                    <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
                    <p className="text-base text-muted">{desc}</p>
                </div>
            </div>
            {children}
        </section>
    );
}

// Small tile on the colourful banner
function Stat({ label, value }) {
    return (
        <div className="min-w-[110px] rounded-2xl bg-white/15 px-5 py-3 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/80">{label}</p>
            <p className="mt-1 font-display text-xl font-bold">{value}</p>
        </div>
    );
}

const primaryBtn =
    "rounded-full bg-primary px-6 py-3 font-display font-bold text-white shadow-md transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60";
const ghostBtn =
    "rounded-full border-2 border-primary px-5 py-2 text-center font-bold text-primary transition hover:bg-primary-soft";

// "Shravani Pilane" -> "SP"
function initialsOf(name) {
    const parts = (name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "🙂";
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function readSpeakPref() {
    try {
        return localStorage.getItem(SPEAK_KEY) !== "off"; // on by default
    } catch {
        return true;
    }
}

export default function Profile() {
    const [user, setUser] = useState(() => getUser() || {});

    // The backend sends class_level; older saved sessions may use studentClass
    const savedClass = user.class_level || user.studentClass || "";

    // ---------- Details form: name, email, class, stream (same boxes as Sign up) ----------
    const [form, setForm] = useState({
        name: user.name || "",
        email: user.email || "",
        studentClass: savedClass,
        stream: user.stream || "",
    });
    const [touched, setTouched] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [saving, setSaving] = useState(false);
    const [note, setNote] = useState({ text: "", kind: "" });

    const problems = onlyProblems({
        name: validateName(form.name),
        email: validateEmail(form.email),
        studentClass: form.studentClass ? "" : "Please choose your class.",
        stream: form.stream ? "" : "Please choose your stream.",
    });
    const errorFor = (field) => (touched[field] || submitted ? problems[field] : undefined);

    const fieldProps = (field) => ({
        value: form[field],
        onChange: (event) => {
            setForm({ ...form, [field]: event.target.value });
            setNote({ text: "", kind: "" });
        },
        onBlur: () => setTouched({ ...touched, [field]: true }),
        error: errorFor(field),
    });

    const changed =
        form.name.trim() !== (user.name || "") ||
        form.email.trim().toLowerCase() !== (user.email || "").toLowerCase() ||
        form.studentClass !== savedClass ||
        form.stream !== (user.stream || "");

    async function handleSave(event) {
        event.preventDefault();
        setSubmitted(true);

        const firstProblem = Object.keys(problems)[0];
        if (firstProblem) {
            document.getElementById(firstProblem)?.focus();
            return;
        }

        setSaving(true);
        try {
            const updated = await updateProfile({
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                studentClass: form.studentClass,
                stream: form.stream,
            });
            setUser(updated);
            setNote({ text: "Saved! Your profile is up to date. 🎉", kind: "ok" });
        } catch (error) {
            setNote({ text: error.message, kind: "bad" });
        } finally {
            setSaving(false);
        }
    }

    // ---------- Change password form (same rules as Sign up) ----------
    const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
    const [pwTouched, setPwTouched] = useState({});
    const [pwSubmitted, setPwSubmitted] = useState(false);
    const [pwSaving, setPwSaving] = useState(false);
    const [pwNote, setPwNote] = useState({ text: "", kind: "" });

    let confirmMessage = "";
    if (!pw.confirm) confirmMessage = "Please type the new password again.";
    else if (pw.confirm !== pw.next) confirmMessage = "The two passwords do not match.";

    const pwProblems = onlyProblems({
        current: pw.current ? "" : "Please type your current password.",
        next: validateNewPassword(pw.next),
        confirm: confirmMessage,
    });
    const pwErrorFor = (field) => (pwTouched[field] || pwSubmitted ? pwProblems[field] : undefined);

    const pwFieldProps = (field) => ({
        value: pw[field],
        onChange: (event) => {
            setPw({ ...pw, [field]: event.target.value });
            setPwNote({ text: "", kind: "" });
        },
        onBlur: () => setPwTouched({ ...pwTouched, [field]: true }),
        error: pwErrorFor(field),
    });

    async function handlePassword(event) {
        event.preventDefault();
        setPwSubmitted(true);

        const firstProblem = Object.keys(pwProblems)[0];
        if (firstProblem) {
            document.getElementById(`pw-${firstProblem}`)?.focus();
            return;
        }

        setPwSaving(true);
        try {
            await changePassword({ currentPassword: pw.current, newPassword: pw.next });
            setPw({ current: "", next: "", confirm: "" });
            setPwTouched({});
            setPwSubmitted(false);
            setPwNote({ text: "Password changed! 🔒", kind: "ok" });
        } catch (error) {
            setPwNote({ text: error.message, kind: "bad" });
        } finally {
            setPwSaving(false);
        }
    }

    // ---------- Buddy's voice switch ----------
    const [speak, setSpeak] = useState(readSpeakPref);

    function toggleSpeak() {
        const next = !speak;
        setSpeak(next);
        try {
            localStorage.setItem(SPEAK_KEY, next ? "on" : "off");
        } catch {
            /* storage blocked: the switch still works for this visit */
        }
    }

    return (
        <div className="min-h-screen w-full bg-surface">
            <TopNav />

            <div className="relative overflow-hidden bg-gradient-to-b from-primary-soft via-surface to-surface px-6 pb-12 pt-24 sm:px-10 sm:pt-28">
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 rounded-full bg-coral/10" />

                <div className="relative flex w-full flex-col gap-6 motion-safe:animate-fade-up">
                    <Link
                        to="/hub"
                        aria-label="Back to Hub"
                        title="Back to Hub"
                        className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-line bg-white text-2xl shadow-sm transition hover:border-primary hover:bg-primary-soft"
                    >
                        <span aria-hidden="true">{HUB_ICON}</span>
                    </Link>

                    {/* Colourful banner: big title + who you are */}
                    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dark p-6 shadow-md sm:p-8">
                        <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-coral/30" />
                        <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 h-52 w-52 rounded-full bg-amber/20" />

                        <div className="relative flex flex-col gap-6">
                            <h1 className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
                                My Profile
                            </h1>

                            <div className="flex flex-col gap-6 md:flex-row md:items-center">
                                <span
                                    aria-hidden="true"
                                    className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber to-coral font-display text-4xl font-extrabold text-white shadow-lg ring-4 ring-white/40"
                                >
                                    {initialsOf(user.name)}
                                </span>

                                <div className="min-w-0">
                                    <p className="truncate font-display text-2xl font-bold text-white sm:text-3xl">
                                        {user.name || "Student"}
                                    </p>
                                    <p className="mt-1 truncate text-white/90">{user.email || "No email saved"}</p>
                                </div>

                                <div className="flex flex-wrap gap-3 md:ml-auto">
                                    <Stat label="Class" value={savedClass || "—"} />
                                    <Stat label="Stream" value={user.stream || "—"} />
                                    <Stat label="Buddy voice" value={speak ? "On 🔊" : "Off 🔇"} />
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="grid items-start gap-6 lg:grid-cols-3">
                        {/* Left (wide): details + password */}
                        <div className="flex flex-col gap-6 lg:col-span-2">
                            <Card
                                icon="✏️"
                                bg="bg-amber-soft"
                                ink="text-amber-ink"
                                title="Your details"
                                desc="Changing class or stream updates the books Buddy suggests."
                            >
                                <form onSubmit={handleSave} noValidate className="mt-5 flex flex-col gap-5 border-t-2 border-line pt-5">
                                    <TextField
                                        label="Full name"
                                        id="name"
                                        autoComplete="name"
                                        placeholder="Your name"
                                        {...fieldProps("name")}
                                    />

                                    <TextField
                                        label="Email"
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="you@example.com"
                                        {...fieldProps("email")}
                                    />

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <SelectField label="Class" id="studentClass" options={classes} {...fieldProps("studentClass")} />
                                        <SelectField label="Stream" id="stream" options={streams} {...fieldProps("stream")} />
                                    </div>

                                    <div>
                                        <button type="submit" disabled={saving || !changed} className={primaryBtn}>
                                            {saving ? "Saving..." : "Save changes"}
                                        </button>
                                        <Note note={note} />
                                    </div>
                                </form>
                            </Card>

                            <Card
                                icon="🔒"
                                bg="bg-primary-soft"
                                ink="text-primary-dark"
                                title="Change password"
                                desc="Use 8+ characters with a letter and a number."
                            >
                                <form onSubmit={handlePassword} noValidate className="mt-5 flex flex-col gap-5 border-t-2 border-line pt-5">
                                    <TextField
                                        label="Current password"
                                        id="pw-current"
                                        type="password"
                                        autoComplete="current-password"
                                        placeholder="Your current password"
                                        {...pwFieldProps("current")}
                                    />

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <TextField
                                            label="New password"
                                            id="pw-next"
                                            type="password"
                                            autoComplete="new-password"
                                            placeholder="8+ characters with a letter and a number"
                                            {...pwFieldProps("next")}
                                        />
                                        <TextField
                                            label="Confirm new password"
                                            id="pw-confirm"
                                            type="password"
                                            autoComplete="new-password"
                                            placeholder="Type the new password again"
                                            {...pwFieldProps("confirm")}
                                        />
                                    </div>

                                    <div>
                                        <button type="submit" disabled={pwSaving} className={primaryBtn}>
                                            {pwSaving ? "Changing..." : "Change password"}
                                        </button>
                                        <Note note={pwNote} />
                                    </div>
                                </form>
                            </Card>
                        </div>

                        {/* Right column: voice + shortcuts */}
                        <div className="flex flex-col gap-6">
                            <Card icon="🗣️" bg="bg-mint-soft" ink="text-mint-ink" title="Buddy's voice" desc="Read answers out loud?">
                                <div className="mt-5 flex items-center justify-between gap-4 border-t-2 border-line pt-5">
                                    <span id="speak-label" className="font-display text-lg font-bold text-ink">
                                        {speak ? "Buddy speaks answers" : "Text answers only"}
                                    </span>
                                    <button
                                        type="button"
                                        role="switch"
                                        aria-checked={speak}
                                        aria-labelledby="speak-label"
                                        onClick={toggleSpeak}
                                        className={`relative h-8 w-14 shrink-0 rounded-full transition ${speak ? "bg-primary" : "bg-line-strong"}`}
                                    >
                                        <span
                                            className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${speak ? "left-7" : "left-1"}`}
                                        />
                                    </button>
                                </div>
                            </Card>

                            <Card icon="🚀" bg="bg-coral-soft" ink="text-coral-ink" title="Jump to" desc="Where next?">
                                <div className="mt-5 flex flex-col gap-3 border-t-2 border-line pt-5">
                                    <Link to="/ask" className={ghostBtn}>💬 Ask Buddy</Link>
                                    <Link to="/history" className={ghostBtn}>🕑 Chat history</Link>
                                    <Link to="/qr" className={ghostBtn}>📷 Scan a QR</Link>
                                    <Link to="/settings" className={ghostBtn}>⚙️ Settings</Link>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}