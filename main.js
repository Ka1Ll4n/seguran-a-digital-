const tamanhoNicknameElemento = document.querySelector('.parametro-senha__texto');
const campoNickname = document.querySelector('#campo-senha'); // Reutilizando o ID
const checkbox = document.querySelectorAll('.checkbox');
const unicidadeNickname = document.querySelector('.forca'); // Reutilizando a classe
const valorEntropia = document.querySelector('.entropia');

// Variáveis de controle
let tamanhoNickname = 8; // Tamanho padrão ajustado
tamanhoNicknameElemento.textContent = tamanhoNickname;

// 'Alfabetos' adaptados para NICKNAMES
const letras = 'abcdefghijklmnopqrstuvxywz';
const consoantes = 'bcdfghjklmnpqrstvwxyz'; // Para a lógica de unicidade
const vogais = 'aeiou'; // Para a substituição
const numeros = '0123456789';
const simbolos = '_-.'; // Símbolos comuns em nicknames

// Botões de controle de tamanho
const botoes = document.querySelectorAll('.parametro-senha__botao');
botoes[0].onclick = diminuiTamanho;
botoes[1].onclick = aumentaTamanho;

// --- Funções de Controle de Tamanho ---

function diminuiTamanho() {
    if (tamanhoNickname > 4) { // Limite mínimo para nickname
        tamanhoNickname--;
    }
    tamanhoNicknameElemento.textContent = tamanhoNickname;
    geraNickname();
}

function aumentaTamanho() {
    if (tamanhoNickname < 16) { // Limite máximo para nickname
        tamanhoNickname++;
    }
    tamanhoNicknameElemento.textContent = tamanhoNickname;
    geraNickname();
}

// --- Event Listeners dos Checkboxes ---
for (let i = 0; i < checkbox.length; i++) {
    checkbox[i].onclick = geraNickname;
}

// Chamada inicial para preencher o campo
geraNickname();

// --- Função Principal de Geração de Nickname ---

function geraNickname() {
    let base = letras; // Começa sempre com letras
    let nickname = '';

    // Verifica o checkbox 'Com Números' (índice 1)
    if (checkbox[1].checked) {
        base = base + numeros;
    }

    // Verifica o checkbox 'Com Underscores' (índice 2)
    if (checkbox[2].checked) {
        base = base + simbolos;
    }

    // Lógica principal de geração
    for (let i = 0; i < tamanhoNickname; i++) {
        let indiceAleatorio = Math.floor(Math.random() * base.length);
        let caractere = base[indiceAleatorio];
        
        // Verifica o checkbox 'Substituir Vogais' (índice 3)
        if (checkbox[3].checked) {
            if (vogais.includes(caractere)) {
                // Substitui vogais por números ou um caractere especial (ex: '4' ou '@')
                // Aumenta a 'unicidade'
                const substituicao = ['4', '3', '@', '1', '0']; 
                caractere = substituicao[Math.floor(Math.random() * substituicao.length)];
            }
        }
        nickname += caractere;
    }

    // Se apenas letras estiver checado, força a base a ser apenas letras (índice 0)
    // Nota: O HTML já coloca 'apenas letras' como padrão checado.
    if (checkbox[0].checked && !checkbox[1].checked && !checkbox[2].checked && !checkbox[3].checked) {
         // Não muda a base, mantém apenas letras. 
         // O código acima já garante isso se os outros não estiverem checados.
    }
    
    // Se o nickname resultante estiver vazio (o que não deve ocorrer com o padrão), exibe uma mensagem
    if (nickname.length === 0) {
        campoNickname.value = 'Selecione um estilo!';
        classificaUnicidade(0); // Força Unicidade Baixa
        return;
    }

    campoNickname.value = nickname;
    classificaUnicidade(base.length);
}

// --- Função de Classificação de Unicidade ---

function classificaUnicidade(tamanhoBase) {
    // Entropia é um bom indicador de unicidade, pois mede a complexidade.
    let entropia = tamanhoNickname * Math.log2(tamanhoBase > 1 ? tamanhoBase : 1); 
    
    // console.log("Entropia do Nickname:", entropia);
    
    // Remove classes anteriores
    unicidadeNickname.classList.remove('fraca', 'media', 'forte');

    // Classificação adaptada:
    if (entropia > 25) { // Alto nível de complexidade/unicidade
        unicidadeNickname.classList.add('forte');
    } else if (entropia > 15 && entropia <= 25) { // Nível médio
        unicidadeNickname.classList.add('media');
    } else if (entropia <= 15) { // Nível baixo
        unicidadeNickname.classList.add('fraca');
    }
    
    // Atualiza o texto de 'Unicidade'
    if (tamanhoNickname >= 12 && entropia > 25) {
        valorEntropia.textContent = "Seu nickname é Altamente Único e Criativo!";
    } else if (entropia > 15) {
        valorEntropia.textContent = "Um nickname com Unicidade Aceitável.";
    } else {
        valorEntropia.textContent = "Este estilo é Comum. Tente adicionar números ou underscores.";
    }
}