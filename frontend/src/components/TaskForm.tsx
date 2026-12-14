import { useState } from "react"
type TaskFormProps ={
    onCancel: () => void
    onAddTask: (title: string, descriprion: string) => void
}
function TaskForm({onCancel, onAddTask}: TaskFormProps){
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    function handleSubmit(event: React.FormEvent<HTMLFormElement>){
        event.preventDefault()

        onAddTask(title, description)

    }
    return(
        <form onSubmit={handleSubmit}>
            <h2>Nova Tarefa</h2>

            <div>
                <label htmlFor="title">Título</label>
                <input
                type="text"
                id="title"
                required
                placeholder="Digite o título da tarefa"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                />
            </div>

            <div>
                <label htmlFor="description">Descrição</label>
                <textarea
                    id="description"
                    placeholder="Descreva sua tarefa"
                    required
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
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