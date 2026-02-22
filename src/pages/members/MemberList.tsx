import React, { useEffect } from "react";
import { fetchMembers } from "../../context/members/actions";
import { useMembersDispatch } from "../../context/members/context";

import MemberListItems from "./MemberListItems";
const MemberList: React.FC = () => {
  const dispatchMembers = useMembersDispatch();

  useEffect(() => {
    // updating the state at the top level component
    fetchMembers(dispatchMembers);
  }, []);
  return (
    <div className="flex flex-col gap-3 mt-5 max-w-2xl">
      <MemberListItems />
    </div>
  );
};
export default MemberList;
