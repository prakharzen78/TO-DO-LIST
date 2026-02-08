import React, { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';


function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showfinished, setshowfinished] = useState(true);

  useEffect(() => {
    let storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      let todos = JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, []);


  const savels = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  const togglefin = (e) => {
    setshowfinished(!showfinished);
  }

  const Edit = (id) => {
    let t = todos.filter(i => i.id === id);
    setTodo(t[0].todo);

    const newtodos = todos.filter(item => item.id !== id);
    setTodos(newtodos);
    savels();
  }

  const Delete = (id) => {
    const newtodos = todos.filter(item => item.id !== id);
    setTodos(newtodos);
    savels();
  }

  const handleadd = (e) => {
    setTodos([...todos, { id: uuidv4(), todo, iscompleted: false }]);
    setTodo("");
    console.log(todos);
    savels();
  }

  const handlechange = (e) => {
    setTodo(e.target.value);
    savels();
  }

  const handlecheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => item.id === id);
    let newtodos = [...todos];
    newtodos[index].iscompleted = !newtodos[index].iscompleted;
    setTodos(newtodos)
    savels();
  }
  return (
    <>
      <div className="flex flex-col bg-[#001b23] h-[480px] w-[100%] text-white items-center">
        <div className=" pt-[30px] font-[300] text-[30px] font-[Quicksand] sm:text-[60px] sm:font-[500]">
          CHAOS IN TICKLIST
        </div>

        <div className="task w-[350px] ">
          <div className="flex mt-[35px] gap-4">
            <input
              type="text"
              placeholder="Add task.."
              onChange={handlechange}
              value={todo}
              className=" w-[360px] px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={handleadd} disabled={todo.length <= 2} className=" ml-[8px] flex items-center justify-center cursor-pointer bg-gray-700 rounded-4xl h-[40px] w-[55px] " >
              Add
            </button>
          </div>
        </div>

        <div className="todos w-[300px] text-white sm:w-[700px] mt-[20px] ">
          {todos.length == 0 && <div className=" text-xl text-center mt-[20px]">No Todos Found</div>}
          <input type="checkbox" onChange={togglefin} name="" checked={showfinished} id="" className='cursor-pointer'/> Show Finished
          {todos.map(item => {
            return (!showfinished || item.iscompleted) && <div key={item.id} className="todos flex mt-[20px] gap-[1px] items-center justify-between w-full ">
              <div className="flex gap-3 items-center">
                <input className="cursor-pointer" name={item.id} onChange={handlecheckbox} type="checkbox" checked={item.iscompleted} id="" />
                <div className=" text-xl"> <div className={item.iscompleted ? "line-through" : ""}>{item.todo}</div></div>
              </div>
              <div className="buttons flex space-x-2">
                <button onClick={() => Edit(item.id)} className=" h-[40px] w-[60px] bg-gray-700 rounded-4xl cursor-pointer ">Edit</button>
                <button onClick={() => Delete(item.id)} className="h-[40px] w-[60px] bg-gray-700 rounded-4xl cursor-pointer">Delete</button>
              </div>
            </div>
          })}
        </div>
      </div>
      <div className=" bg-black w-[100%] h-[5px]">
      </div>

    </>



  )
}

export default App
