import './Dashboard.css'
import TaskForm from '../components/TaskForm'
import { useState } from 'react'

function Dashboard(){
    const[isOpen, setIsOpen] = useState(false)
    const[editingTask, setEditingTask] = useState<number | null>(null)
    const [tasks, setTasks] = useState<
        {
            id: number
            title: string
            description: string
            status: 'pendente' | 'Em andamento' | 'Concluída'
        }[]
    >([])

     function addTask(title: string, description: string){
        const newTask = {
            id: Date.now(),
            title: title,
            description: description,
            status: 'pendente' as const,
        }
        setTasks((currentTasks) => [...currentTasks, newTask])
        setIsOpen(false)

     }

     function updateTaskStatus(id: number, newStatus: 'pendente' | 'Em andamento' | 'Concluída'){
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === id
                    ? {...task, status: newStatus}
                    : task
            ) 
        )
        setEditingTask(null)
        setIsOpen(false)
     }

     function handleEditTask(TaskId: number){
        setEditingTask(TaskId)
        setIsOpen(true)
     }

     const pendingTasks = tasks.filter(
        (task) => task.status === 'pendente'
     ).length

     const inProgressTasks = tasks.filter(
        (task) => task.status === 'Em andamento'
     ).length

     const completedTasks = tasks.filter(
        (task) => task.status === 'Concluída'
     ).length

     const taskBeingEdited = tasks.find(
        (task) => task.id === editingTask
     )
     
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
                    onCancel={() => {
                        setIsOpen(false)
                        setEditingTask(null)
                    }}
                    onAddTask={addTask}
                    //onUpdateTask={}  //======= Arrumar ======
                    initialTitle={taskBeingEdited?.title}
                    initialDescription={taskBeingEdited?.description}
                    isEditing={editingTask !== null}
                    
                />
            )}

            <section className = "dashboard-stats">
                <div className = "stat-card">
                    <p>Total de tarefas</p>
                    <h2>{tasks.length}</h2>
                </div>

                <div className = "stat-card">
                    <p>pendentes</p>
                    <h2>{pendingTasks}</h2>
                </div>

                <div className = "stat-card">
                    <p>Em andamento</p>
                    <h2>{inProgressTasks}</h2>
                </div>

                <div className = "stat-card">
                    <p>Concluídas</p>
                    <h2>{completedTasks}</h2>
                </div>
            </section>

            <section className='task-section'>
                <h2>Minhas Tarefas</h2>
                {tasks.length === 0 ? (
                <p className="empty-tasks">
                    Você ainda não possui tarefas. Que tal criar sua primeira?
                </p>
            ) : (
                tasks.map((task) => (
                    <div key={task.id} className="task-item">
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>

                        <span className={`task-status ${task.status.toLowerCase().replace(' ', '-')}`}>
                            {task.status}
                        </span>

                        <select
                            value={task.status}
                            onChange={(event) =>
                                updateTaskStatus(
                                    task.id,
                                    event.target.value as typeof task.status
                                )
                            }
                        >
                            <option value="Pendente">Pendente</option>
                            <option value="Em andamento">Em andamento</option>
                            <option value="Concluída">Concluída</option>
                        </select>
                    </div>
                ))
            )}
                
            </section>
        </main>
    )
}

export default Dashboard