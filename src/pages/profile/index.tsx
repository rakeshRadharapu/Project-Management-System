import { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { UserCircleIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import { fetchUser, updateUser, UserProfile } from "./actions";

type FormInputs = {
  name: string;
  password: string;
  confirmPassword: string;
};

const ProfilePage = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<FormInputs>();

  useEffect(() => {
    const stored = localStorage.getItem("userData");
    if (!stored) return;
    const user = JSON.parse(stored);
    fetchUser(user.id)
      .then((data) => {
        setProfile(data);
        reset({ name: data.name, password: "", confirmPassword: "" });
      })
      .finally(() => setIsLoading(false));
  }, [reset]);

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    if (!profile) return;
    setSaveStatus("saving");
    const payload: { name?: string; password?: string } = {};
    if (data.name !== profile.name) payload.name = data.name;
    if (data.password) payload.password = data.password;

    try {
      const updated = await updateUser(profile.id, payload);
      setProfile(updated);
      localStorage.setItem("userData", JSON.stringify(updated));
      reset({ name: updated.name, password: "", confirmPassword: "" });
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 3000);
    } catch {
      setSaveStatus("error");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <span className="text-slate-500">Loading...</span>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-slate-100 rounded-full p-4">
          <UserCircleIcon className="h-12 w-12 text-slate-500" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">{profile?.name}</h1>
          <p className="text-sm text-slate-500">{profile?.email}</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-medium text-slate-700 mb-6">Edit Profile</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Name
            </label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              className="w-full border border-slate-300 rounded-md py-2 px-3 text-slate-700 focus:outline-none focus:border-blue-500"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={profile?.email ?? ""}
              disabled
              className="w-full border border-slate-200 rounded-md py-2 px-3 text-slate-400 bg-slate-50 cursor-not-allowed"
            />
            <p className="text-slate-400 text-xs mt-1">Email cannot be changed.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              New Password
            </label>
            <input
              type="password"
              placeholder="Leave blank to keep current password"
              {...register("password", {
                minLength: { value: 1, message: "Password must not be empty if provided" },
              })}
              className="w-full border border-slate-300 rounded-md py-2 px-3 text-slate-700 focus:outline-none focus:border-blue-500"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Repeat new password"
              {...register("confirmPassword", {
                validate: (val) =>
                  !watch("password") || val === watch("password") || "Passwords do not match",
              })}
              className="w-full border border-slate-300 rounded-md py-2 px-3 text-slate-700 focus:outline-none focus:border-blue-500"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={!isDirty || saveStatus === "saving"}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium py-2 px-6 rounded-md transition-colors"
            >
              {saveStatus === "saving" ? "Saving..." : "Save Changes"}
            </button>
            {saveStatus === "saved" && (
              <span className="flex items-center gap-1 text-green-600 text-sm">
                <CheckCircleIcon className="h-4 w-4" />
                Saved successfully
              </span>
            )}
            {saveStatus === "error" && (
              <span className="text-red-500 text-sm">Failed to save. Try again.</span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
