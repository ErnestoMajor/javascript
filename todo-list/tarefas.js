const button = document.querySelector('.button');
const input = document.querySelector('.box-input');
const list = document.querySelector('.listcompleta');

let minhaListaDeTarefas = [];

function adicionarTarefa() {
  const valorDoInput = input.value.trim();

  if (valorDoInput === '') {
    alert('Por favor, digite uma tarefa.');
    return;
  }

  minhaListaDeTarefas.push(valorDoInput);
  input.value = '';
  mostrarTarefas();
}

function mostrarTarefas() {
  list.innerHTML = '';

  minhaListaDeTarefas.forEach((tarefa) => {
    const item = document.createElement('li');
    item.className = 'task';

    const imagemConcluido = document.createElement('img');
    imagemConcluido.src = './img/checked.png';
    imagemConcluido.alt = 'Concluído';

    const texto = document.createElement('p');
    texto.textContent = tarefa;

    const imagemExcluir = document.createElement('img');
    imagemExcluir.src = './img/trash.png';
    imagemExcluir.alt = 'Excluir';

    item.append(imagemConcluido, texto, imagemExcluir);
    list.append(item);
  });
}

button.addEventListener('click', adicionarTarefa);