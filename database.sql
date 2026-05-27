-- Criação do banco de dados (se não existir)
CREATE DATABASE IF NOT EXISTS empresa_db;
USE empresa_db;

-- Criação da tabela de funcionários
CREATE TABLE IF NOT EXISTS funcionarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    cargo VARCHAR(150) NOT NULL,
    salario DECIMAL(10, 2) NOT NULL
);

-- Inserindo alguns dados de exemplo (opcional)
INSERT INTO funcionarios (nome, cargo, salario) VALUES 
('João Silva', 'Desenvolvedor Frontend', 5500.00),
('Maria Oliveira', 'Designer UX/UI', 6200.00),
('Carlos Souza', 'Gerente de Projetos', 8500.00);
