"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useStore } from "@/store/useStore";

// ✅ Zod Schema — validation rules
const postSchema = z.object({
    title: z
        .string()
        .min(3, "Title must be at least 3 characters")
        .max(100, "Title must be under 100 characters"),
    body: z
        .string()
        .min(10, "Body must be at least 10 characters")
        .max(500, "Body must be under 500 characters"),
});

// Type from schema
type PostFormData = z.infer<typeof postSchema>;

interface AddPostFormProps {
    onSuccess: () => void;
}

export default function AddPostForm({ onSuccess }: AddPostFormProps) {
    const { addLocalPost } = useStore();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting, isSubmitSuccessful },
    } = useForm<PostFormData>({
        resolver: zodResolver(postSchema),
    });

    // On form submit
    const onSubmit = async (data: PostFormData) => {
        try {
            // Small delay to show submitting state
            await new Promise((resolve) => setTimeout(resolve, 500));

            // Save to zustand + localStorage
            addLocalPost({
                title: data.title,
                body: data.body,
            });

            reset(); // Clear form
            onSuccess(); // Tell parent (close form, go to page 1)
        } catch (err) {
            console.error("Failed to add post", err);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-6">

            {/* Form Header */}
            <h3 className="text-lg font-bold text-gray-800 mb-4">
                ✏️ Add New Post
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">

                {/* Title Field */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-700">
                        Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        {...register("title")}
                        type="text"
                        placeholder="Enter post title..."
                        className={`w-full px-4 py-2 border rounded-lg text-sm
            focus:outline-none focus:ring-2 transition-all duration-200
            ${errors.title
                                ? "border-red-400 focus:ring-red-300 bg-red-50"
                                : "border-gray-300 focus:ring-blue-400"
                            }`}
                    />
                    {/* Title Error */}
                    {errors.title && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                            ⚠️ {errors.title.message}
                        </p>
                    )}
                    {/* Character count */}
                    <p className="text-gray-400 text-xs text-right">max 100 characters</p>
                </div>

                {/* Body Field */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-700">
                        Body <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        {...register("body")}
                        placeholder="Enter post content..."
                        rows={5}
                        className={`w-full px-4 py-2 border rounded-lg text-sm resize-none
            focus:outline-none focus:ring-2 transition-all duration-200
            ${errors.body
                                ? "border-red-400 focus:ring-red-300 bg-red-50"
                                : "border-gray-300 focus:ring-blue-400"
                            }`}
                    />
                    {/* Body Error */}
                    {errors.body && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                            ⚠️ {errors.body.message}
                        </p>
                    )}
                    {/* Character count */}
                    <p className="text-gray-400 text-xs text-right">max 500 characters</p>
                </div>

                {/* Success Message */}
                {isSubmitSuccessful && (
                    <div className="bg-green-50 border border-green-300 text-green-700 
          text-sm px-4 py-2 rounded-lg">
                        ✅ Post added successfully!
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg
          hover:bg-blue-700 transition-colors duration-200 font-medium text-sm
          disabled:opacity-60 disabled:cursor-not-allowed flex items-center 
          justify-center gap-2"
                >
                    {isSubmitting ? (
                        <>
                            <span className="animate-spin">⏳</span> Submitting...
                        </>
                    ) : (
                        "Submit Post"
                    )}
                </button>

            </form>
        </div>
    );
}