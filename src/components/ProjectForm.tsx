import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { http } from "../services/http";
import { useState } from "react";
import type { Project } from "../types";

interface ProjectFormProps {
  onSuccess: (project: Project) => void; // project must have id
  defaultValues?: { title: string; body: string };
}

interface FormData {
  title: string;
  body: string;
}

// Validation Schema
const schema = yup.object({
  title: yup.string().required("Title is required"),
  body: yup.string().required("Description is required"),
});

export default function ProjectForm({ onSuccess, defaultValues }: ProjectFormProps) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: defaultValues || { title: "", body: "" },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await http.post("/posts", data); // mock POST request
        const newProject: Project = {
        id: Math.random(),
        title: res.data.title,
        body: res.data.body,
        };
        onSuccess(newProject);
      reset();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4 border rounded">
      <div>
        <label className="block mb-1 font-semibold">Title</label>
        <input
          {...register("title")}
          className="w-full border p-2 rounded"
        />
        {errors.title && <p className="text-red-500">{errors.title.message}</p>}
      </div>

      <div>
        <label className="block mb-1 font-semibold">Description</label>
        <textarea
          {...register("body")}
          className="w-full border p-2 rounded"
        />
        {errors.body && <p className="text-red-500">{errors.body.message}</p>}
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Saving..." : "Save Project"}
      </button>
    </form>
  );
}
