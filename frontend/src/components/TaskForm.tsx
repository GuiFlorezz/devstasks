type TaskFormProps ={
    onCancel: () => void
}
function TaskForm({onCancel}: TaskFormProps){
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

            <button type="submit">
                Criar tarefa
            </button>

            <button type="button" onClick={onCancel}>
                Cancelar
            </button>
        </form>
    )
}

export default TaskForm