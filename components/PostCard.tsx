import { Post } from "@/types";

interface PostCardProps {
    post: Post;
    index: number;
}

export default function PostCard({ post, index }: PostCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-3
    hover:shadow-lg transition-shadow duration-200">

            {/* Post Number */}
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">
                Post #{index + 1}
            </span>

            {/* Title */}
            <h3 className="text-lg font-bold text-gray-800 capitalize">
                {post.title}
            </h3>

            {/* Body */}
            <p className="text-gray-500 text-sm leading-relaxed capitalize">
                {post.body}
            </p>
        </div>
    );
}