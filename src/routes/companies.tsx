import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/companies")({
  component: RouteComponent,
});

function RouteComponent() {
  const [formData, setFormData] = useState({
    companyName: "",
    address: "",
    openSpots: "",
    monthlyStipend: "",
    hiring: false,
    department: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    alert("company created");

    // try {
    //   const response = await fetch("http://localhost:3030/companies", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       ...formData,
    //     }),
    //   });

    //   if (!response.ok) throw new Error("Failed to add company");

    //   setMessage("✅ Company added successfully!");
    //   setFormData({
    //     companyName: "",
    //     address: "",
    //     hiring: false,
    //     department: "",
    //   });
    // } catch (error) {
    //   setMessage("❌ Something went wrong");
    // }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto mt-20  bg-white shadow-xl rounded-xl p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Company</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          type="text"
          name="address"
          placeholder="Address (e.g. Ikeja, Lagos)"
          value={formData.address}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <input
          type="number"
          name="openSpots"
          placeholder="available spots e.g,12"
          value={formData.openSpots}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <input
          type="number"
          name="monthlyStipend"
          placeholder="monthly stipend e.g 50,000"
          value={formData.monthlyStipend}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="hiring"
            checked={formData.hiring}
            onChange={(e) =>
              setFormData({
                ...formData,
                hiring: e.target.checked,
              })
            }
          />
          Currently Hiring
        </label>

        {/* <input
          type="text"
          name="department"
          placeholder="department (e.g. ₦80,000/month)"
          value={formData.department}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        /> */}

        <input
          type="text"
          name="department"
          placeholder="Eligible Students (comma separated)"
          value={formData.department}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white text-purple-600 py-2 rounded-lg font-semibold hover:bg-purple-700 transition disabled:bg-blue-400"
        >
          {loading ? "Adding..." : "Add Company"}
        </button>
      </form>

      {message && <p className="mt-4 text-center font-medium">{message}</p>}
    </div>
  );
}
