import { useState } from "react";
import axios from "axios";

interface Props {
  token: string;
}

export default function SurveyForm({ token }: Props) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    income: "",
    conditions: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post("http://localhost:4000/api/survey", form, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    alert("Survey submitted");
  };

  return (
    <div className="p-4 border rounded shadow mb-4">
      <h2 className="text-xl font-bold mb-2">Survey Form</h2>
      <input
        className="border p-2 mb-2 w-full"
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        className="border p-2 mb-2 w-full"
        name="age"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
      />
      <select
        className="border p-2 mb-2 w-full"
        name="gender"
        value={form.gender}
        onChange={handleChange}
      >
        <option value="">Select</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
      <input
        className="border p-2 mb-2 w-full"
        name="income"
        placeholder="Annual Income"
        value={form.income}
        onChange={handleChange}
      />
      <input
        className="border p-2 mb-2 w-full"
        name="conditions"
        placeholder="Health Conditions"
        value={form.conditions}
        onChange={handleChange}
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit
      </button>
    </div>
  );
}
