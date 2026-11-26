import React from 'react'
import {TaskShare} from "../context/TaskShare";
import  { useContext} from 'react'
const Forms=() =>
{
  const {
    title,description,
    dueDate,
    priority,
    handleTitle,handleDescription,
    handleDueDate,
    handlePriority,
    handleAddTasks
  } = useContext(TaskShare);

  return (
    <form
      onSubmit={handleAddTasks}
      action=""
      className="gap-y-3 overflow-hidden bg-[rgba(255,255,255,0.39)] transition-all duration-700 ease-in-out rounded-lg   flex flex-col   items-center md:gap-y-4 sm:justify-between sm:px-2  w-full "
    >
      <div className="w-full h-auto">
        <label htmlFor="title" className="block font-semibold mb-1">
          title :
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={handleTitle}
          required
          placeholder="enter task title ..."
          className="w-full h-12  bold outline-1 border-0 focus-within:border-none rounded   capitalize  indent-2"
        />
      </div>
      <div className="h-full w-full">
        <label htmlFor="description" className="block font-semibold mb-1">
          description :
        </label>
        <textarea
          
          value={description}
          className="border outline-0  w-full resize-none rounded-lg h-12 shadow-lg"
          onChange={handleDescription}
          name=""
          id="description"
          placeholder="enter title description..."
        ></textarea>
      </div>

      <div className="h-full w-full">
        <label htmlFor="dueDate" className="mb-1 block font-semibold">
          {" "}
          targetDate :{" "}
        </label>
        <input
          title={`task end duration
               i.e  mm-dd-yyyy`}
          value={dueDate}
          onChange={handleDueDate}
          type="date"
          name=""
          id="dueDate"
          required
          placeholder="end date"
          className="w-full cursor-pointer bold outline-1 rounded h-12 capitalize  indent-2 "
        />
      </div>

      <div className="w-full h-full ">
        <label htmlFor="priority" className="font-semibold mb-1 block">
          priority :
        </label>
        <select
          name=""
          id="priority"
          value={priority}
          onChange={handlePriority}
          className="w-full h-12 bold outline-1 rounded bg-gray-300 capitalize cursor-pointer"
        >
          <optgroup label="select a priority">
            <option value="high">high</option>
            <option value="medium">medium</option>
            <option value="low">low</option>
          </optgroup>
        </select>
      </div>
      <div className="h-full w-full ">
        <button
          type="submit"
          role="button"
          className="cursor-pointer h-15 my-3 bg-gray-400    px-3  rounded-lg font-bold capitalize min-w-30 w-full hover:bg-slate-400"
        >
          add task
        </button>
      </div>
    </form>
  );
}

export default Forms