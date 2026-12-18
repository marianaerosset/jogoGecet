-- Cadastro das categorias do jogo
INSERT INTO categories (name)
VALUES
    ('História'),
    ('Entretenimento'),
    ('Geografia'),
    ('Esportes'),
    ('Artes'),
    ('GECET'),
    ('Ciência e Tecnologia'),
    ('Matemática')
ON CONFLICT (name) DO NOTHING;