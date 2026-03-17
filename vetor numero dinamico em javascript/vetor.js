// 1. Estrutura do Objeto Venda e Array principal
let vendas = [];
let proximoId = 1;

// Seleção de elementos do DOM (usando querySelector seguindo boas práticas)
const inputVendedor = document.querySelector('#vendedor');
const inputValor = document.querySelector('#valor');
const btnAdicionar = document.querySelector('#btnAdicionar');
const btnRemoverUltimo = document.querySelector('#btnRemoverUltimo');
const btnLimparTudo = document.querySelector('#btnLimparTudo');
const tabelaCorpo = document.querySelector('#tabelaCorpo');
const tabelaVendas = document.querySelector('#tabelaVendas');
const mensagemVazia = document.querySelector('#mensagemVazia');
const infoDiv = document.querySelector('#totalVendasTexto');

// Função auxiliar para formatar os valores em Real (Moeda)
const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// Função auxiliar para pegar apenas a data formatada
const obterData = () => {
    const dataObj = new Date();
    return dataObj.toLocaleDateString('pt-BR');
};

// 2 e 3. Manipulação de DOM e Interface: Atualiza a tabela na tela
const atualizarTabela = () => {
    // Limpa a tabela antes de recriar as linhas
    tabelaCorpo.innerHTML = '';
    
    // Mostra/esconde tabela e mensagem baseada no tamanho do array
    if (vendas.length === 0) {
        tabelaVendas.classList.add('tabela-escondida');
        mensagemVazia.style.display = 'block';
        infoDiv.textContent = 'Total de vendas registradas: 0';
        return;
    }
    
    tabelaVendas.classList.remove('tabela-escondida');
    mensagemVazia.style.display = 'none';
    
    // Usando forEach (função de alta ordem) para renderizar o array
    vendas.forEach((venda) => {
        const linha = document.createElement('tr');
        
        linha.innerHTML = `
            <td>#${venda.id}</td>
            <td>${venda.vendedor}</td>
            <td>${formatarMoeda(venda.valorBruto)}</td>
            <td class="valor-destaque">${formatarMoeda(venda.valorComDesconto)}</td>
            <td>${venda.dataHora}</td>
            <td>
                <button class="btn-acao-remover" data-id="${venda.id}">Remover</button>
            </td>
        `;

        // 2. Remoção - Botão remover específico da linha
        const btnRemoverItem = linha.querySelector('.btn-acao-remover');
        btnRemoverItem.addEventListener('click', () => {
            removerVendaPorId(venda.id, venda.vendedor);
        });

        tabelaCorpo.appendChild(linha);
    });
    
    // Atualiza a informação de rodapé
    infoDiv.textContent = `Total de vendas registradas: ${vendas.length}`;
};

// 2. Funcionalidades Obrigatórias: Cadastrar Venda e Cálculos
const cadastrarVenda = () => {
    const vendedorTexto = inputVendedor.value.trim();
    const valorBrutoTexo = inputValor.value;
    const valorBruto = parseFloat(valorBrutoTexo);
    
    // Validações (Alerta para campos vazios e números inválidos)
    if (!vendedorTexto) {
        alert('Por favor, informe o nome do vendedor!');
        inputVendedor.focus();
        return;
    }
    
    if (!valorBrutoTexo || isNaN(valorBruto) || valorBruto <= 0) {
        alert('Por favor, digite um valor numérico válido e maior que zero para a venda!');
        inputValor.focus();
        return;
    }
    
    // Cálculo do desconto de 10%
    const valorComDesconto = valorBruto * 0.90;
    
    // Criação do objeto da nova venda
    const novaVenda = {
        id: proximoId++,
        vendedor: vendedorTexto,
        valorBruto: valorBruto,
        valorComDesconto: valorComDesconto,
        dataHora: obterData()
    };
    
    // Uso do push para inserir o objeto no array
    vendas.push(novaVenda);
    
    // Limpa os campos do formulário
    inputVendedor.value = '';
    inputValor.value = '';
    inputVendedor.focus();
    
    // Atualiza a tabela dinamicamente
    atualizarTabela();
};

// 2. Remoção - Remover o último item (pop)
const removerUltimaVenda = () => {
    if (vendas.length === 0) {
        alert('Erro: A lista de vendas já está vazia!');
        return;
    }
    
    const vendaRemovida = vendas.pop();
    atualizarTabela();
    alert(`A última venda (ID #${vendaRemovida.id}) do vendedor "${vendaRemovida.vendedor}" foi removida.`);
};

// 2. Remoção - Limpar Todos os registros
const limparTudo = () => {
    if (vendas.length === 0) {
        alert('A lista já está vazia!');
        return;
    }
    
    if (confirm('Atenção: Você tem certeza que deseja apagar TODAS as vendas do sistema?')) {
        vendas = []; // Zera o array de vendas
        proximoId = 1; // Reseta o contador de id
        atualizarTabela();
        alert('Todos os registros foram excluídos com sucesso.');
    }
};

// 2. Remoção - Função acionada pelo botão na linha da tabela
const removerVendaPorId = (id, vendedorName) => {
    if (confirm(`Tem certeza que deseja remover a venda do vendedor ${vendedorName}?`)) {
        // Usando filter (função de alta ordem) para remover apenas aquele item específico
        vendas = vendas.filter(venda => venda.id !== id);
        atualizarTabela();
    }
};

// 4. Instrução Técnica: Event Listeners (boas práticas)
btnAdicionar.addEventListener('click', cadastrarVenda);
btnRemoverUltimo.addEventListener('click', removerUltimaVenda);
btnLimparTudo.addEventListener('click', limparTudo);

// Adicionando atalhos de "Enter" para facilitar a usabilidade
inputVendedor.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') inputValor.focus();
});
inputValor.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') cadastrarVenda();
});

// Inicialização da interface na primeira carga
atualizarTabela();