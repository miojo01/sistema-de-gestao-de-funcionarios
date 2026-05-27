import db from '../config/db.js';

//Função para buscar e listar funcionários do banco de dados com tratamento de erro
export const listarFuncionarios = (req, res) => {
    db.query('SELECT * FROM funcionarios', (err, results) => {
        if (err) return res.status(500).json({erro: 'Erro ao buscar funcionários.'});
        res.json(results);
    });
};

//Função para inserir funcionário com tratamento de erro
export const inserirFuncionario = (req, res) => {
    const { nome, cargo, salario } = req.body;

    const sql = 'INSERT INTO funcionarios (nome, cargo, salario) VALUES (?,?,?)'; //Utiliza os pontos de interrogação para previnir SQL Injection

    db.query(sql, [nome, cargo, salario], err => {
        if (err) return res.status(500).json({erro: 'Erro ao inserir funcionário.'});
        res.json({mensagem: 'Funcionário inserido com sucesso!'});
    });
};

//Função para atualizar funcionário com tratamento de erro
export const atualizarFuncionario = (req, res) => {
    const { id } = req.params;
    const { nome, cargo, salario } = req.body;

    const sql = 'UPDATE funcionarios SET nome=?, cargo=?, salario=? WHERE id=?';
    
    db.query(sql, [nome, cargo, salario, id], err => {
        if (err) return res.status(500).json({erro: 'Erro ao atualizar funcionário.'});
        res.json({ mensagem: 'Funcionário atualizado com sucesso!' });
    });
}

//Função para excluir funcionário com tratamento de erro
export const excluirFuncionario = (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM funcionarios WHERE id=?', [id], err => {
        if (err) return res.status(500).json({erro: 'Erro ao excluir funcionário.'});
        res.json({ mensagem: 'Funcionário excluído com sucesso!'});
    })
}