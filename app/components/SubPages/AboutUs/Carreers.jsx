"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FaCloudUploadAlt } from "react-icons/fa";

export default function Careers() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    applyingFor: "",
    qualification: "",
    experience: 1,
    resume: null, // Stores the File Object now
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleExperience = (operation) => {
    setFormData((prev) => ({
      ...prev,
      experience:
        operation === "increment"
          ? prev.experience + 1
          : Math.max(0, prev.experience - 1),
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    // Store the FILE OBJECT, not just the name
    setFormData({ ...formData, resume: file ? file : null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("gender", formData.gender);
      data.append("applyingFor", formData.applyingFor);
      data.append("qualification", formData.qualification);
      data.append("experience", formData.experience);
      if (formData.resume) {
        data.append("resume", formData.resume);
      }

      const res = await fetch("/api/submitCareer", {
        method: "POST",
        body: data,
      });

      if (res.ok) {
        // ---------------------------------------------------------
        // 1. Fire GTM Event (Before clearing data)
        // ---------------------------------------------------------
        if (typeof window !== "undefined" && window.dataLayer) {
          window.dataLayer.push({
            event: "form_submit",
            formType: "Career Application", // distinct name to separate from Contact/Admission
            inputs: {
              name: formData.name,
              applyingFor: formData.applyingFor,
              experience: formData.experience,
              qualification: formData.qualification,
            },
          });
        }

        // 2. Success & Reset
        setSuccessMsg("Application submitted successfully!");
        setFormData({
          name: "",
          gender: "",
          applyingFor: "",
          qualification: "",
          experience: 1,
          resume: null,
        });

        // 3. Redirect
        router.push("/thankyou");
      } else {
        setSuccessMsg("Something went wrong. Please try again later.");
      }
    } catch (error) {
      console.error(error);
      setSuccessMsg("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-themeBg min-h-screen">
      <div className="bg-themeOrangeColor relative py-8">
        <div
          className="absolute inset-0 z-0 opacity-80"
          style={{
            backgroundImage: "url('/assets/testibg.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "400px",
            backgroundPosition: "top left",
          }}
        />
        <h2 className="text-[#0D1D85] text-3xl md:text-4xl underline underline-offset-8 decoration-2 z-10 relative font-bold text-center">
          Careers
        </h2>
      </div>

      <div className="py-16 px-4 md:px-10 font-sans max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-30 items-start">
          {/* Content  */}
          <div className="text-[#0D1D85] lg:col-span-6 flex flex-col justify-center gap-6 pt-8 lg:pr-10 lg:mt-20">
            <h3 className="text-3xl md:text-4xl font-bold">Working with NPS</h3>
            <div className="text-sm md:text-lg leading-relaxed text-justify flex flex-col gap-4 font-medium opacity-90">
              <p>
                Inviting applications for teaching and non-teaching posts from
                qualified and experienced candidates for the upcoming academic
                session. Kindly mail the details to{" "}
                <a
                  href="mailto:info@npssing.com"
                  className="underline font-bold"
                >
                  info@npssing.com
                </a>
              </p>
            </div>
          </div>

          {/* Form  */}
          <div className="w-full bg-[#FFC233] lg:col-span-5 p-8 md:p-10 rounded-[30px] shadow-lg">
            <h3 className="text-[#0D1D85] text-2xl font-bold mb-6">
              Apply Now
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5 text-[#0D1D85]">
              <div>
                <label className="block text-[#0D1D85] font-semibold mb-2">
                  Name:
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white border-none focus:outline-none focus:ring-2 focus:ring-[#0D1D85]/20"
                />
              </div>

              <div>
                <label className="block text-[#0D1D85] font-semibold mb-2">
                  Gender:
                </label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer bg-white px-4 py-2 rounded-xl w-full">
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      onChange={handleChange}
                      className="accent-[#0D1D85] w-4 h-4"
                    />{" "}
                    Male
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer bg-white px-4 py-2 rounded-xl w-full">
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      onChange={handleChange}
                      className="accent-[#0D1D85] w-4 h-4"
                    />{" "}
                    Female
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-[#0D1D85] font-semibold mb-2">
                  Applying For:
                </label>

                <div className="pr-3 bg-[#f5f7ff] rounded-lg cursor-pointer">
                  <select
                    name="applyingFor"
                    value={formData.applyingFor}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl  cursor-pointer bg-white border-none focus:outline-none focus:ring-0! focus:ring-transparent! outline-none!"
                  >
                    <option value="">Select Position</option>
                    <option value="Admin">Admin</option>
                    <option value="Academic">Academic</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#0D1D85] font-semibold mb-2">
                  Qualification:
                </label>
                <input
                  type="text"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border-none focus:outline-none focus:ring-2 focus:ring-[#0D1D85]/20"
                />
              </div>

              <div>
                <label className="block text-[#0D1D85] font-semibold mb-2">
                  Experience (Years):
                </label>
                <div className="flex items-center bg-white rounded-xl w-fit overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleExperience("decrement")}
                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-lg font-bold transition-colors"
                  >
                    -
                  </button>
                  <input
                    type="text"
                    readOnly
                    value={formData.experience}
                    className="w-16 text-center py-3 border-none outline-none font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => handleExperience("increment")}
                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-lg font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[#0D1D85] font-semibold mb-2">
                  Upload Resume:
                </label>
                <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-[#0D1D85]/30 rounded-xl cursor-pointer bg-white hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <FaCloudUploadAlt className="text-2xl text-[#0D1D85] mb-1" />
                    <p className="text-sm text-gray-500">
                      {formData.resume ? (
                        /* FIX IS HERE: Render formData.resume.name */
                        <span className="text-[#0D1D85] font-semibold">
                          {formData.resume.name}
                        </span>
                      ) : (
                        <>
                          <span className="font-semibold text-themeOrangeColor">
                            Browse
                          </span>{" "}
                          PDF Attach
                        </>
                      )}
                    </p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                  />
                </label>
              </div>

              <div className="flex justify-center pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#0D1D85] cursor-pointer text-white py-3 px-12 rounded-full font-semibold hover:bg-[#071257] transition-colors duration-300 shadow-md hover:shadow-lg"
                >
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </div>

              {successMsg && (
                <p className="text-green-800 font-semibold text-center mt-2 bg-green-100 p-2 rounded-lg">
                  {successMsg}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
