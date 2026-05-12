USE senai;

CREATE TABLE clientes(
	id int(11) NOT NULL UNIQUE AUTO_INCREMENT,
    nome varchar(50) NOT NULL,
    email varchar(100) NOT NULL UNIQUE,
    senha varchar(150) NOT NULL,
    PRIMARY KEY(id)
);