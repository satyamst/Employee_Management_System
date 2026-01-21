import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

function TaskList({ data }) {

  if (!data?.tasks || data.tasks.length === 0) {
    return (
      <div className="text-white mt-10">
        No tasks available
      </div>
    );
  }

  return (
    <div
      id="tasklist"
      className="h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-5 mt-10" >
      {data.tasks.map((elem, id) => {

        if (elem.active) {
          return <AcceptTask key={id} data={elem} />;
        }

        if (elem.newTask) {
          return <NewTask key={id} data={elem} />;
        }

        if (elem.completed) {
          return <CompleteTask key={id} data={elem} />;
        }

        if (elem.failed) {
          return <FailedTask key={id} data={elem} />;
        }

        return (
          <div key={id} className="text-white">
            Recheck your task
          </div>
        );
      })}
    </div>
  );
}

export default TaskList;
