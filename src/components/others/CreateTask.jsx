import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

function CreateTask() {
  const { employees, setEmployees } = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const categories = ["Design", "Development", "Testing", "Bug Fix", "Meeting"];

  const submitHandler = (e) => {
    e.preventDefault();

    if (!assignTo || !category) return;

    const taskObj = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };

    const updatedEmployees = employees.map((emp) => {
      if (emp.firstName === assignTo) {
        return {
          ...emp,
          tasks: [...(emp.tasks || []), taskObj],
          taskNumber: {
            ...emp.taskNumber,
            newTask: emp.taskNumber.newTask + 1,
          },
        };
      }
      return emp;
    });

    setEmployees(updatedEmployees);

    setTaskTitle("");
    setTaskDescription("");
    setTaskDate("");
    setAssignTo("");
    setCategory("");
  };

  return (
    <div className="p-5 bg-[#1c1c1c] mt-7 rounded">
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap w-full justify-between"
      >
        <div className="w-1/2 space-y-3">
          <input
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="w-4/5 px-2 py-1 rounded border bg-[#1c1c1c] text-white 
             focus:ring-2 focus:ring-emerald-500"
            placeholder="Task Title"
          />

          <input
            type="date"
            value={taskDate}
            onChange={(e) => setTaskDate(e.target.value)}
            className="w-4/5 px-2 py-1 rounded border bg-[#1c1c1c] text-white 
             focus:ring-2 focus:ring-emerald-500"
          />

        
          <select
            value={assignTo}
            onChange={(e) => setAssignTo(e.target.value)}
            className="w-4/5 px-2 py-1 rounded border bg-[#1c1c1c] text-white 
             focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.firstName}>
                {emp.firstName}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-4/5 px-2 py-1 rounded border bg-[#1c1c1c] text-white 
             focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select Category</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <textarea
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          className="w-2/5 h-44 bg-transparent border rounded p-2 outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="Task Description"
        />

        <button onClick={submitHandler} className="bg-emerald-500 hover:bg-emerald-600 text-white focus:ring-2 focus:ring-emerald-500 px-5 py-2 mt-4 rounded">
          Create Task
        </button>
      </form>
    </div>
  );
}

export default CreateTask;
