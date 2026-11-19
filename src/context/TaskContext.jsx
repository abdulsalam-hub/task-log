import React from "react";
import {TaskShare} from "./TaskShare";
import {useState, useEffect} from "react";

const TaskContext = ({children}) => {
  const [task, setTask] = useState(() => {
    const saved = window.localStorage.getItem("task");
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("high");
  function handleTitle(ev) {
    setTitle(ev.target.value);
  }
  function handleDescription(ev) {
    setDescription(ev.target.value);
  }
  function handleDueDate(ev) {
    setDueDate(ev.target.value);
  }
  function handlePriority(ev) {
    setPriority(ev.target.value);
  }

  function handleAddTasks(ev) {
    const tasks = {
      id: new Date().getSeconds(),
      title,
      description,
      createdDate: new Date().toISOString().slice(0, 10),
      dueDate,
      completed: false,
      priority
    };
    ev.preventDefault();
    const nowDate = new Date(tasks.createdDate).setHours(0, 0, 0, 0);
    const endDate = new Date(tasks.dueDate).setHours(0, 0, 0, 0);

    if(tasks.title=="") return;
  
    if(nowDate>endDate) {
      alert("targetDate cannot be less than present date.")
      return;
    };
    setTask([tasks, ...task]);
    setTitle("");
    setDescription("");
    setPriority("high");
    setDueDate("");
  }
  function handleDelete(id) {
    const filtered = task.filter((tasks) => tasks.id !== id);
    const firm = window.confirm(`Are you sure to delete this task ?
    
    deleted task cannot be undone.  `);
    firm && setTask(filtered);
  }

  function handleComplete(id) {
    const complete = task.map((tasks) => {
      return tasks.id === id ? {...tasks, completed: !tasks.completed} : tasks;
    });

    setTask(complete);
  }
  useEffect(() => {
    window.localStorage.setItem("task", JSON.stringify(task));
  }, [task]);
  useEffect(() => {
    function handleDate() {
      const cont = new Date().toISOString().slice(0, 10);
      const end = new Date(cont).setHours(0, 0, 0, 0);
      task.find((item) => {
        const due = new Date(item.dueDate).setHours(0, 0, 0, 0);
        if (due < end) {
          handleComplete(item.id);
        }
           if (due == end) {
             Notification.requestPermission().then((permission) => {
               if (permission === "granted") {
                 new Notification(
                   `TASK LOG
          Something was done to your tasks!`,
                   {
                     body: " 🚀congratulation on your successful task completed! 🎉👏🏻",
                     icon: "/src/assets/task.jpg",
                     vibrate: [200, 100, 200]
                   }
                 );
                 Notification.onclick = () => {
                   window.location.href =
                     "https://tasklog-place.vercel.app/taskplace";
                   location.href = "http://localhost:5173/taskplace";
                 };
               } else {
                 alert("permission to send 'notification' not granted");
               }
             });
        }
        
            });

     
    }
 handleDate();
 
  
  }, []);

  const com = task.filter((item) => {
    return item.completed;
  });
  const completed = com.length;
  const inp = task.filter((item) => {
    return !item.completed;
  });
  const inprogress = inp.length;
  return (
    <>
      <TaskShare.Provider
        value={{
          task,
          title,
          dueDate,
          priority,
          description,
          handleTitle,
          handleDueDate,
          handlePriority,
          handleDescription,
          handleAddTasks,
          handleDelete,
          handleComplete,
          completed,
          inprogress
        }}
      >
        {children}
      </TaskShare.Provider>
    </>
  );
};

export default TaskContext;
