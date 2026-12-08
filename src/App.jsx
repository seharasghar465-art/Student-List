import React, { useState } from "react";

const App = () => {
  const [student, setStudent] = useState([]);
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [className, setClassName] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const submit = (e) => {
    e.preventDefault();
    setDate("");
    setName("");
    setRollNumber("");
    setClassName("");
    setEmail("");
    setGender("");
    const copyStudents = [...student];
    copyStudents.push({ name, rollNumber, className, gender, email, date });
    setStudent(copyStudents);
  };
  const deleteStudent = (idx) => {
    const copyStudents = [...student];
    copyStudents.splice(idx, 1);
    setStudent(copyStudents);
  };
  return (
    <div className="p-4 w-full">
      <form
        onSubmit={(e) => {
          submit(e);
        }}
        action=""
      >
        <div className="bg-[#ebf2fe] border border-[#deeafe] rounded-xl w-full">
          <div className="flex gap-2 px-2 py-4 items-center">
            <span className="w-7 h-7 rounded-full bg-[#4974f8] text-white text-2xl flex items-center justify-center">
              +
            </span>
            <h3 className="text-[#102a86] font-bold text-2xl">
              Add New Student
            </h3>
          </div>
          <div className="bg-white w-full p-4 rounded-xl flex justify-between gap-y-4 flex-wrap items-center">
            <div className="w-[33%] flex flex-col items-start">
              <h6 className="font-normal text-sm mb-2">Name</h6>
              <input
                onChange={(e) => {
                  setName(e.target.value);
                }}
                className="w-full border-[#e7edf7] outline-0 rounded text-[#4b5163] border text-sm px-2 py-3"
                required
                type="text"
                placeholder="Enter student name"
                value={name}
              />
            </div>
            <div className="w-[33%] flex flex-col items-start">
              <h6 className="font-normal text-sm mb-2">Roll Number</h6>
              <input
                onChange={(e) => {
                  setRollNumber(e.target.value);
                }}
                className="w-full border-[#e7edf7] outline-0 rounded text-[#4b5163] border text-sm px-2 py-3"
                required
                type="text"
                placeholder="Enter roll number"
                value={rollNumber}
              />
            </div>
            <div className="w-[33%] flex flex-col items-start">
              <h6 className="font-normal text-sm mb-2">Class</h6>
              <input
                onChange={(e) => {
                  setClassName(e.target.value);
                }}
                className="w-full border-[#e7edf7] outline-0 rounded text-[#4b5163] border text-sm px-2 py-3"
                required
                type="text"
                placeholder="Select class"
                value={className}
              />
            </div>
            <div className="w-[33%] flex flex-col items-start">
              <h6 className="font-normal text-sm mb-2">Gender</h6>
              <input
                onChange={(e) => {
                  setGender(e.target.value);
                }}
                className="w-full border-[#e7edf7] outline-0 rounded text-[#4b5163] border text-sm px-2 py-3"
                required
                type="text"
                placeholder="Select gender"
                value={gender}
              />
            </div>
            <div className="w-[33%] flex flex-col items-start">
              <h6 className="font-normal text-sm mb-2">Email</h6>
              <input
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                className="w-full border-[#e7edf7] outline-0 rounded text-[#4b5163] border text-sm px-2 py-3"
                required
                type="email"
                placeholder="Enter Email"
                value={email}
              />
            </div>
            <div className="w-[33%] flex flex-col items-start">
              <h6 className="font-normal text-sm mb-2">Date of Birth</h6>
              <input
                onChange={(e) => {
                  setDate(e.target.value);
                }}
                className="w-full border-[#e7edf7] outline-0 rounded text-[#4b5163] border text-sm px-2 py-3"
                required
                type="date"
                value={date}
              />
            </div>
            <button className="bg-[#416ef9] flex items-center cursor-pointer text-white px-4 py-2 rounded-xl font-normal text-md">
              <span className="mr-2 font-extrabold text-3xl">+</span>Add
              Students
            </button>
          </div>
        </div>
      </form>
      <div className="bg-[#ebf2fe] border border-[#deeafe] rounded-xl w-full mt-10">
        <div className="flex gap-2 px-2 py-4 items-center">
          <span className="w-7 h-7 p-5 rounded-full bg-[#4974f8] text-white text-2xl flex items-center justify-center">
            ☰
          </span>
          <h3 className="text-[#102a86] font-bold text-2xl">Student List</h3>
        </div>
        <div className="w-full bg-white rounded-2xl p-5">
          <table className="w-full bg-[#ebf2fe] rounded-2xl flex flex-col gap-2  border border-[#ebf2fe]">
            <tr className="flex items-center justify-between p-4">
              <th className="flex-1 font-bold text-md text-start">#</th>
              <th className="flex-1 font-bold text-md text-start">Name</th>
              <th className="flex-1 font-bold text-md text-start">
                Roll Number
              </th>
              <th className="flex-1 font-bold text-md text-start">Class</th>
              <th className="flex-1 font-bold text-md text-start">Gender</th>
              <th className="flex-1 font-bold text-md text-start">Email</th>
              <th className="flex-1 font-bold text-md text-start">
                Date of Birth
              </th>
              <th className="flex-1 font-bold text-md text-start">Actions</th>
            </tr>
            {student.map((val, idx) => {
              return (
                <tr
                  key={idx}
                  className="gap-7 flex items-center justify-between p-4 bg-white rounded-2xl"
                >
                  <td className="flex-1 text-start text-sm font-normal">
                    {idx + 1}
                  </td>
                  <td className="flex-1 text-start text-sm font-normal">
                    {val.name}
                  </td>
                  <td className="flex-1 text-start text-sm font-normal">
                    {val.rollNumber}
                  </td>
                  <td className="flex-1 text-start text-sm font-normal">
                    <span className="bg-[#e0effe] text-[#5f93f8] px-4 py-2 rounded-full">
                      {val.className}
                    </span>
                  </td>
                  <td className="flex-1 text-start text-sm font-normal">
                    <span className="bg-[#fee2ef] text-[#fe425a] px-4 py-2 rounded-full">
                      {val.gender}
                    </span>
                  </td>
                  <td className="flex-1 text-start text-sm font-normal">
                    {val.email}
                  </td>
                  <td className="text-start flex-1 text-sm font-normal">
                    {val.date}
                  </td>
                  <td className="flex-1 text-start text-sm font-normal">
                    <button
                      className="bg-[#fe425a] text-white px-5 py-2 rounded-md cursor-pointer"
                      onClick={() => deleteStudent(idx)}
                    >
                      delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;
