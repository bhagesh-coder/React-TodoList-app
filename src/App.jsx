import { useState, useRef } from 'react'
import './App.css'
import todoIcon from "./assets/todo.svg";
import plusIcon from "./assets/plus.svg";
import Check from "./assets/check.svg";


function App() {
  let [todoList, setTodoList] = useState([]);

function saveTodoList(event) {
  event.preventDefault();

  let toname = event.target.toname.value.trim();

  if (toname === "") {
    alert("Please enter the text");
    return;
  }

  if (todoList.some(todo => todo.text === toname)) {
    alert("Already exists");
    return;
}

  let finalTodoList = [
  ...todoList,
  {
    text: toname,
    completed: false,
    editing: false,

  },
];
  setTodoList(finalTodoList);

  event.target.toname.value = "";
}


  
  let list=todoList.map((value,index)=>{
      return(
        <TodoListItems 
      value={value} 
      key={index} 
      todoList={todoList} 
      setTodoList={setTodoList}
      indexNumber={index}
      />
      )
      
  })
  const total = todoList.length;

const completed = todoList.filter(
  (todo) => todo.completed
).length;

const remaining = total - completed;
  return (
  <div>

      <div className='title p-3 '>
        <div className='flex justify-center gap-4'>
           <img src={todoIcon} alt="Todo" className="w-10 h-10 mt-1 " />
          <h1 className=" font-poppins text-5xl font-bold text-center text-indigo-950">
            
             My Todo List
          </h1>
        </div>
       <p className="text-center text-gray-500 mt-3 text-lg font-poppins">
       Add your tasks and stay organized ✨
       </p>  
     </div>
    
    
    
    
    
       
       <div className='todoList flex justify-center mt-0 '>
         <form onSubmit={saveTodoList} className='flex items-center gap-4'>
          <input type='text' name='toname' placeholder="What's on your mind?" className='flex-1
    px-5
    py-3 
    mt-3
    w-167
    text-lg
    text-gray-700
    placeholder-gray-400
    bg-white
    border
    border-gray-200
    rounded-2xl
    shadow-md
    outline-none
    transition-all
    duration-300
    focus:border-indigo-500
    focus:ring-4
    focus:ring-indigo-200
    focus:shadow-lg '></input>

    <button className='
    flex
    px-7
    py-3
    mt-3
    gap-1
    rounded-2xl
    bg-gradient-to-r
    from-indigo-500
    to-purple-600
    text-white
    font-semibold
    text-lg
    shadow-lg
    cursor-pointer
    transition-all
    duration-300
    hover:from-indigo-600
    hover:to-purple-700
    hover:shadow-2xl
    hover:scale-105
    active:scale-95
    focus:outline-none
    focus:ring-4
    focus:ring-indigo-300
  '><img src={plusIcon} alt="plusIcon" className="w-4 h-4 mt-1.5 text-white " stroke="currentColor"/>Save</button>
         </form>
       </div>

       <div className='taskCounter flex justify-center gap-2 mt-4'>
            <div className="flex justify-center gap-5 bg-[#F5F3FF] border border-[#E9E5FF] w-65 h-15 rounded-2xl shadow-lg p-1.5 text-center hover:shadow-2xl transition-all duration-300 mt-0">
           <p className="text-gray-500 text-lg text-indigo-600 font-medium mt-2 ">Total Tasks</p>
          <h2 className="text-3xl font-bold text-indigo-600 mt-1">{total}</h2>
        </div>
         {/* Completed */}
        <div className="flex justify-center gap-5 bg-[#F0FDF4] border border-[#D1FADF] w-65 h-15 rounded-2xl shadow-lg p-1.5 text-center hover:shadow-2xl transition-all duration-300 mt-0">
          <p className="text-gray-500 text-lg text-green-500 font-medium mt-2">Completed</p>
          <h2 className="text-3xl font-bold text-green-500 mt-1">{completed}</h2>
        </div>
        {/* Remaining */}
        <div className="flex justify-center gap-5 bg-[#FFF7ED] border border-[#FED7AA] w-65 h-15 rounded-2xl shadow-lg p-1.5 text-center hover:shadow-2xl transition-all duration-300">
          <p className="text-gray-500 text-lg text-red-500 font-medium mt-2">Remaining</p>
          <h2 className="text-3xl font-bold text-red-500 mt-1">{remaining}</h2>
        </div>
       </div>


       <div className='outerdiv  mt-2.5 h-[270px] overflow-y-auto '>
         <ul>
            {list}
         </ul>

       </div>


<div className="fixed bottom-2 left-1/2 -translate-x-1/2">
  <div className="flex items-center justify-center gap-4">
    <div className="w-20 h-px bg-gray-300"></div>

    <span className="text-xl text-indigo-500">💜</span>

    <div className="w-20 h-px bg-gray-300"></div>
  </div>

  <p className="mt-1 text-center text-gray-500 text-lg font-medium">
    Keep going! You're doing great 🚀
  </p>
</div>
















  
  
  </div>  
  );
}

export default App;

function TodoListItems({value,indexNumber,todoList,setTodoList})
{

  function toggleComplete() {
  let updatedList = [...todoList];

  updatedList[indexNumber].completed =
    !updatedList[indexNumber].completed;

  setTodoList(updatedList);
}

  function deleteItem()
  {
    let finalList=todoList.filter((v,i)=>i!=indexNumber);
    setTodoList(finalList);
  }

  function editTodo()
  {
     let editList = [...todoList];
     editList[indexNumber].editing= !editList[indexNumber].editing;
     setTodoList(editList);
  }

  function handleChange(e) {
  let updatedList = [...todoList];

  updatedList[indexNumber].text = e.target.value;

  setTodoList(updatedList);
}

 return (
  <li className="flex justify-between items-center w-[800px] mx-auto mt-5 px-6 py-2 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all">
    {/* Left side */}
    <div className="flex items-center gap-4">

      {/* Checkmark Circle */}
     <div
  onClick={toggleComplete} className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300
    ${
      value.completed
        ? "bg-green-500 text-white"
        : "border-2 border-gray-400 text-transparent hover:border-green-500"
    }
  `}
>
  ✓
</div>

      {/* Todo Text */}
      <span>{
  value.editing ? (

    <input
      type="text"
      value={value.text}
      onChange={handleChange}
    />

  ) : (

    <span
      className={`text-lg transition-all ${
        value.completed
          ? "line-through text-gray-400"
          : "text-gray-700"
      }`}
    >
      {value.text}
    </span>

  )
}</span>
    </div>
    
    {/*right side*/}
    <div className='flex gap-2'>
      {value.editing ? (<button onClick={editTodo} className='
    flex
    px-2
    py-1
    mt-1
    gap-1
    rounded-2xl
    bg-gradient-to-r
    from-indigo-500
    to-purple-600
    text-white
    font-semibold
    text-lg
    shadow-lg
    cursor-pointer
    transition-all
    duration-300
    hover:from-indigo-600
    hover:to-purple-700
    hover:shadow-2xl
    hover:scale-105
    active:scale-95
    focus:outline-none
    focus:ring-4
    focus:ring-indigo-300'>Save</button>) : (<button onClick={editTodo} className='
    flex
    px-2
    py-1
    mt-1
    gap-1
    rounded-2xl
    bg-gradient-to-r
    from-indigo-500
    to-purple-600
    text-white
    font-semibold
    text-lg
    shadow-lg
    cursor-pointer
    transition-all
    duration-300
    hover:from-indigo-600
    hover:to-purple-700
    hover:shadow-2xl
    hover:scale-105
    active:scale-95
    focus:outline-none
    focus:ring-4
    focus:ring-indigo-300'>Edit</button>) }
      
      {/* Delete */}
    <span onClick={deleteItem} className="text-2xl text-red-500 cursor-pointer hover:text-red-700 mt-1">
      &times;
    </span>
    </div>
    
  </li>
);
}

