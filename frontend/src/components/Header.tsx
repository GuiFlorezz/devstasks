import './Header.css' //importar arquivo css para estilizar o componente

function Header (){ //cria a função chamada Header
    return( //retorna o conteúdo visual
        <header>
            <div className="header-brand">
                <h1>DevTasks</h1>
                <p>Gerencie suas tarefas</p>
            </div>
        </header>
    )
}

export default Header //permite usar esse componente em outros arquivos