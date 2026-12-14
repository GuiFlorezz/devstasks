import './Dashboard.css'
import TaskForm from '../components/TaskForm'
import { useState } from 'react'

function Dashboard(){
    const[isOpen, setIsOpen] = useState(false)
    return(
        <main className = "dashboard">
            <section className = "dashboard-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Acompanhe e organize suas tarefas</p>
                </div>

                <button>+ Nova Tarefa</button>
            </section>

            <section className = "dashboard-stats">
                <div className = "stat-card">
                    <p>Total de tarefas</p>
                    <h2>12</h2>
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

            <TaskForm />
        </main>
    )
}

export default Dashboard