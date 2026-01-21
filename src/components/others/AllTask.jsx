import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

function AllTask() {
  const { employees } = useContext(AuthContext);

  console.log(employees);

  return (
    <div className="bg-[#1c1c1c] p-5 rounded mt-5 h-60">
      <div className="bg-blue-400 mb-2 py-2 px-4 flex justify-between rounded">
        <h2 className="text-lg font-medium w-1/5">Employee Name</h2>
        <h5 className="text-lg font-medium w-1/5">New Task</h5>
        <h5 className="text-lg font-medium w-1/5">Accept Task</h5>
        <h5 className="text-lg font-medium w-1/5">Complete Task</h5>
        <h5 className="text-lg font-medium w-1/5">Failed Task</h5>
      </div>

      <div>
        {employees.length > 0 ? (
          employees.map((elem, index) => (
            <div
              key={index}
              className="bg-emerald-500 mb-2 py-2 px-4 flex justify-between rounded"
            >
              <h2 className="text-lg font-medium w-1/5 text-white">
                {elem.firstName}
              </h2>

              <h3 className="text-lg font-medium w-1/5 text-blue-600">
                {elem.taskNumber?.newTask ?? 0}
              </h3>

              <h5 className="text-lg font-medium w-1/5 text-yellow-400">
                {elem.taskNumber?.active ?? 0}
              </h5>

              <h5 className="text-lg font-medium w-1/5 text-white">
                {elem.taskNumber?.completed ?? 0}
              </h5>

              <h5 className="text-lg font-medium w-1/5 text-red-600">
                {elem.taskNumber?.failed ?? 0}
              </h5>
            </div>
          ))
        ) : (
          <p className="text-white text-center">No employee data</p>
        )}
      </div>
    </div>
  );
}

export default AllTask;
