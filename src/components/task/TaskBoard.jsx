import { useState } from "react";
import SearchTask from "./SearchTask";
import TaskActions from "./TaskActions";
import TaskList from "./TaskList";
import AddTaskModal from "./AddTaskMordal";


export default function TaskBoard() {

    const defaultTask = {
        'id': crypto.randomUUID(),
        'title': "Learn React",
        'description': 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. deleniti?',
        'tags': ['web', 'react', 'js'],
        'priority': 'High',
        'isFavorite': true
    }
    const [tasks, setTasks] = useState([defaultTask])
    const [showModal, setShowModal] = useState(false);
    const [taskToUpdate, setTaskToUpdate] = useState(null);

    function handleAddTask(newTask,isAdd) {
        if(isAdd){
            setTasks([...tasks , newTask])

        }
        else{
            setTasks(
                tasks.map(task =>{
                    if(task.id === newTask.id){
                        return newTask;
                    }
                    return  task;
                })
            )
        }
        setShowModal(false)
    }

    function handleEditTask(task){
        setTaskToUpdate(task)
        setShowModal(true);
    }
    function handleCloseClick(){
        setShowModal(false)
        setTaskToUpdate(null);
    }

    return (
        <>
            <div className="bg-black bg-opacity-70 h-full w-full z-10 absolute top-0 left-0"></div>
            <section className="mb-20" id="tasks">
                {showModal && <AddTaskModal 
                onCloseClick={handleCloseClick}
                onSave = {handleAddTask} 
                taskToUpdate={taskToUpdate} />}

                <div className="container">
                    <div className="p-2 flex justify-end">
                        <SearchTask />
                    </div>

                    <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
                        <TaskActions onAddClick={() => setShowModal(true)} />
                        <TaskList tasks={tasks} onEdit={handleEditTask} />
                    </div>
                </div>
            </section>
        </>
    );
}
