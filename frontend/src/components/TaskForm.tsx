function TaskForm(){
    return(
        <form>
            <h2>Nova Tarefa</h2>

            <div>
                <label htmlFor="title">Título</label>
                <input
                type="text"
                id="title"
                placeholder="Digite o título da tarefa"
                />
            </div>

            <div>
                <label htmlFor="description">Descrição</label>
                <input
                    id="description"
                    placeholder="Descreva sua tarefa"
                />
            </div>

            <button type="submit">Criar tarefa</button>
        </form>
    )
}

export default TaskForm