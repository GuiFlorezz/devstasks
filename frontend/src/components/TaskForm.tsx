import { useState } from "react"
type TaskFormProps ={
    onCancel: () => void
    onAddTask: (title: string, descriprion: string) => void
    onUpdateTask?: (title: string, description: string) => void
    initialTitle?: string
    initialDescription?: string
    isEditing?: boolean
}
function TaskForm({
    onCancel,
    onAddTask,
    onUpdateTask,
    initialTitle = '',
    initialDescription = '',
    isEditing = false
}: TaskFormProps){

    const [title, setTitle] = useState(initialTitle)
    const [description, setDescription] = useState(initialDescription)

    function handleSubmit(event: React.FormEvent<HTMLFormElement>){
        event.preventDefault()

        if(isEditing){
            onUpdateTask?.(title, description)
        }
        else{
            onAddTask?.(title, description)
        }

    }
    return(
        <form onSubmit={handleSubmit}>
            <h2>{isEditing ? 'Editar tarefa' : 'Nova tarefa'}</h2>

            <div className="task-form-title">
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

            <div className="task-form-description">
                <label htmlFor="description">Descrição</label>
                <textarea
                    id="description"
                    placeholder="Descreva sua tarefa"
                    required
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />
            </div>

            <button type="submit" className="button-task-creat">
                {isEditing ? 'Salvar alterações' : 'Criar tarefa'}
                
            </button>

            <button type="button" onClick={onCancel} className="button-task-cancel">
                Cancelar
            </button>
        </form>
    )
}

export default TaskForm