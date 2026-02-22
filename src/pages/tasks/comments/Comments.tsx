import React, { Suspense, useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { useCommentsDispatch } from "../../../context/comment/context";
import { addComment, fetchComments } from "../../../context/comment/actions";
import { Comment } from "../../../context/comment/types";
import ErrorBoundary from "../../../components/ErrorBoundary";

const CommentListItems = React.lazy(() => import("./CommentListItems"));

type Inputs = { description: string };

export const Comments = () => {
  const CommentsDispatch = useCommentsDispatch();
  const { projectID, taskID } = useParams();

  useEffect(() => {
    fetchComments(CommentsDispatch, projectID!, taskID!);
  }, [CommentsDispatch, projectID, taskID]);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    if (!data.description.trim()) return;
    const comment: Comment = { description: data.description };
    await addComment(CommentsDispatch, projectID!, taskID!, comment);
    reset();
  };

  return (
    <div className="mt-4 border-t pt-4">
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="commentBox" className="block text-sm font-medium text-gray-700 mb-1">
          Add a Comment
        </label>
        <input
          type="text"
          id="commentBox"
          placeholder="Write a comment..."
          {...register("description", { required: true })}
          className="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:border-blue-500"
        />
        {errors.description && (
          <span className="text-red-500 text-sm">This field is required</span>
        )}
        <button
          type="submit"
          id="addCommentBtn"
          className="w-full bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-md focus:outline-none mt-3"
        >
          Comment
        </button>
      </form>
      <div className="mt-3 max-h-48 overflow-y-auto space-y-2 pr-1">
        <ErrorBoundary>
          <Suspense fallback={<div>Loading...</div>}>
            <CommentListItems />
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  );
};
