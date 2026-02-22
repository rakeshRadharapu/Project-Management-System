import React from "react";
import { TrashIcon } from "@heroicons/react/24/outline";
import { useMembersDispatch, useMembersState } from "../../context/members/context";
import { deleteMember } from "../../context/members/actions";
import { MembersState } from "../../context/members/reducer";

export default function MemberListItems() {
  const state = useMembersState() as MembersState;
  const { members, isLoading, isError, errorMessage } = state;
  const dispatchMembers = useMembersDispatch();

  if (members.length === 0 && isLoading) {
    return <span className="text-slate-500">Loading...</span>;
  }
  if (isError) {
    return <span className="text-red-500">{errorMessage}</span>;
  }

  const handleDelete = async (id: number) => {
    await deleteMember(dispatchMembers, id);
  };

  return (
    <>
          {members.map((member) => (
        <div
          key={member.id}
          className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow dark:bg-gray-800 dark:border-gray-700"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm">
              {member.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-medium text-slate-800 dark:text-white">{member.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{member.email}</p>
            </div>
          </div>
          <button
            onClick={() => handleDelete(member.id)}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="Delete member"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
      ))}
    </>
  );
}
