import './Dashboard.css'
import TaskForm from '../components/TaskForm'
import { useState } from 'react'

function Dashboard(){
    const[isOpen, setIsOpen] = useState(false)
    const [tasks, setTasks] = useState<
        {id: number; title: string; description: string}[]
    >([])

     function addTask(title: string, description: string){
        const newTask = {
            id: Date.now(),
            title: title,
            description: description,
        }
        setTasks((currentTasks) => [...currentTasks, newTask])
        setIsOpen(false)
     }
    return(
        <main className = "dashboard">
            <section className = "dashboard-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Acompanhe e organize suas tarefas</p>
                </div>

                <button onClick={() => setIsOpen(true)}>
                    + Nova Tarefa
                </button>       
            </section>

            {isOpen && (
                <TaskForm 
                    onCancel={() => setIsOpen(false)}
                    onAddTask={addTask}
                />
            )}

            <section className = "dashboard-stats">
                <div className = "stat-card">
                    <p>Total de tarefas</p>
                    <h2>{tasks.length}</h2>
                </div>

                <div className = "stat-card">
                    <p>pendentes</p>
                    <h2>5</h2>
                </div>

                <div className = "stat-card">
                    <p>Em andamento</p>
                    <h2>4</h2>
                </div>

                <div className = "stat-card">
                    <p>Concluídas</p>
                    <h2>3</h2>
                </div>
            </section>

            <section className='task-section'>
                <h2>Minhas Tarefas</h2>
                {tasks.map((task) =>(
                    <div key={task.id}>
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                    </div>
                )
            )}
            </section>
        </main>
    )
}

export default Dashboard