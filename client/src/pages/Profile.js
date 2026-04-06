import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/api";
import { getStoredUser, storeSession } from "../utils/session";

export default function Profile() {
    const [data, setData] = useState({
        name: "",
        email: "",
        bio: "",
        profilePic: "",
    });
    const fileInputRef = useRef(null);

    useEffect(() => {
        const user = getStoredUser();

        if (!user) {
            return;
        }

        setData((current) => ({
            ...current,
            ...user,
        }));

        api.get("/users/profile").then((res) => {
            setData(res.data);
            storeSession(res.data, localStorage.getItem("token"));
        }).catch(() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/";
        });
    }, []);

    const update = async (event) => {
        event.preventDefault();

        const res = await api.put("/users/update", {
            name: data.name,
            bio: data.bio,
            profilePic: data.profilePic,
        });

        setData(res.data);
        storeSession(res.data, localStorage.getItem("token"));
        alert("Profile updated!");
    };

    const uploadImage = async (selectedFile) => {
        if (!selectedFile) {
            return;
        }

        const formData = new FormData();
        formData.append("file", selectedFile);

        const res = await api.post("/users/upload", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });

        setData(res.data.user);
        storeSession(res.data.user, localStorage.getItem("token"));
    };

    const onFileChange = async (event) => {
        const selectedFile = event.target.files?.[0];
        await uploadImage(selectedFile);
        event.target.value = "";
    };

    const openFilePicker = () => {
        fileInputRef.current?.click();
    };

    const avatarText = (data.name || data.email || "U")
        .trim()
        .slice(0, 2)
        .toUpperCase();
    const avatarSrc = data.profilePic
        ? `http://localhost:3000/uploads/${data.profilePic}`
        : null;

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <div className="mx-auto max-w-3xl p-6">
                <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                    <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                        <div className="relative">
                            <button
                                type="button"
                                onClick={openFilePicker}
                                className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-slate-900 shadow-lg"
                            >
                                {avatarSrc ? (
                                    <img
                                        src={avatarSrc}
                                        alt="Profile avatar"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <span className="text-3xl font-bold tracking-[0.2em] text-white">
                                        {avatarText}
                                    </span>
                                )}

                                <span className="absolute bottom-2 right-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-900 shadow">
                                    Edit
                                </span>
                            </button>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={onFileChange}
                                className="hidden"
                            />
                        </div>

                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
                                Profile
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                {data.name || "Your profile"}
                            </h2>
                            <p className="mt-2 text-sm text-slate-500">
                                Keep your public-facing details clean and current.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={update} className="mt-8 space-y-4">
                        <input
                            value={data.name || ""}
                            onChange={(e) =>
                                setData({ ...data, name: e.target.value })
                            }
                            placeholder="Full name"
                            className="input"
                        />

                        <input
                            value={data.email || ""}
                            disabled
                            className="input bg-slate-100 text-slate-500"
                        />

                        <textarea
                            value={data.bio || ""}
                            onChange={(e) =>
                                setData({ ...data, bio: e.target.value })
                            }
                            placeholder="Write a short bio"
                            className="input min-h-32"
                        />

                        <button type="submit" className="btn">
                            Save changes
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
