import { useState } from "react";
import { useForm } from "react-hook-form";

function App() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log(data);
    setSubmitted(true);
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Job Application
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Fill in your details to apply for the position.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          {submitted && (
            <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              Application submitted successfully!
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                placeholder="John Doe"
                {...register("fullName", {
                  required: "Full name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                })}
                className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
                  errors.fullName
                    ? "border-red-400 focus:ring-red-100"
                    : "border-gray-300 focus:border-black focus:ring-gray-100"
                }`}
              />

              {errors.fullName && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Email + Phone */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="john@example.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Enter a valid email address",
                    },
                  })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-black focus:ring-2 focus:ring-gray-100"
                />

                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Phone
                </label>

                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  {...register("phone", {
                    required: "Phone number is required",
                    minLength: {
                      value: 10,
                      message: "Enter a valid phone number",
                    },
                  })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-black focus:ring-2 focus:ring-gray-100"
                />

                {errors.phone && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            {/* Position + Experience */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Position
                </label>

                <select
                  {...register("position", {
                    required: "Please select a position",
                  })}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-black focus:ring-2 focus:ring-gray-100"
                >
                  <option value="">Select position</option>
                  <option value="frontend">Frontend Developer</option>
                  <option value="backend">Backend Developer</option>
                  <option value="fullstack">Full Stack Developer</option>
                  <option value="uiux">UI/UX Designer</option>
                </select>

                {errors.position && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.position.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Experience
                </label>

                <select
                  {...register("experience", {
                    required: "Please select your experience",
                  })}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-black focus:ring-2 focus:ring-gray-100"
                >
                  <option value="">Select experience</option>
                  <option value="fresher">Fresher</option>
                  <option value="1-2">1 - 2 years</option>
                  <option value="3-5">3 - 5 years</option>
                  <option value="5+">5+ years</option>
                </select>

                {errors.experience && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.experience.message}
                  </p>
                )}
              </div>
            </div>

            {/* Portfolio */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Portfolio URL
              </label>

              <input
                type="url"
                placeholder="https://yourportfolio.com"
                {...register("portfolio", {
                  required: "Portfolio URL is required",
                  pattern: {
                    value: /^https?:\/\/.+/,
                    message: "Enter a valid URL",
                  },
                })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-black focus:ring-2 focus:ring-gray-100"
              />

              {errors.portfolio && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.portfolio.message}
                </p>
              )}
            </div>

            {/* Skills */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Primary Skill
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {["React", "JavaScript", "Node.js", "TypeScript"].map(
                  (skill) => (
                    <label
                      key={skill}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 p-3 text-sm hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        value={skill}
                        {...register("skills")}
                        className="h-4 w-4 accent-black"
                      />

                      {skill}
                    </label>
                  )
                )}
              </div>
            </div>

            {/* Cover Letter */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Cover Letter
              </label>

              <textarea
                rows="5"
                placeholder="Tell us why you're a good fit..."
                {...register("coverLetter", {
                  required: "Cover letter is required",
                  minLength: {
                    value: 20,
                    message: "Cover letter must be at least 20 characters",
                  },
                })}
                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-gray-100"
              />

              {errors.coverLetter && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.coverLetter.message}
                </p>
              )}
            </div>

            {/* Terms */}
            <div>
              <label className="flex items-start gap-3 text-sm text-gray-600">
                <input
                  type="checkbox"
                  {...register("terms", {
                    required: "You must accept the terms",
                  })}
                  className="mt-1 h-4 w-4 accent-black"
                />

                <span>
                  I agree to the terms and conditions and confirm that the
                  information provided is correct.
                </span>
              </label>

              {errors.terms && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.terms.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;