import './sidebar.css'

function Sidebar(){
    return(
        <aside className = "Sidebar">
            <nav className = "sidebar-nav">
                <a href="#" className="active">
                    Dashboard
                </a>

                <a href="#">
                    Minhas Tarefas
                </a>

                <a href="#">
                    Configurações
                </a>
            </nav>
        </aside>
    )
}

export default Sidebar