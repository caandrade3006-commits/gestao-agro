# Gestão Agro

Aplicativo web em português para computador e celular, com salvamento rápido.

Use **Abrir Agro local** para testar o painel, as vendas e o estoque. A opção de conexão privada exige o servidor da empresa configurado separadamente.

## Executar localmente

Na pasta do projeto, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000 no navegador.

A versão web usa o armazenamento do navegador. Cada endereço e perfil possui dados próprios. O repositório não inclui banco de produção, credenciais nem cópias de segurança. Para hospedar, sirva os arquivos estáticos por HTTPS na raiz do site.
