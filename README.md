# De Salles Advocacia

Prévia comercial independente de Álvaro José para o Dr. Fabiano de Salles Junior. Sem vínculo contratual. Não publicar.

## Visualização local

Abra o terminal nesta pasta e execute `npm.cmd ci` se as dependências ainda não estiverem instaladas. Inicie com `npm.cmd run dev` e acesse http://127.0.0.1:5173/ . Use Ctrl+C para encerrar. O projeto foi executado com Node 26 e Microsoft Edge no Windows.

- Com o servidor ativo, execute `npm.cmd test` em outro terminal. O Playwright usa Edge, atualiza screenshots e testa as sete dimensões solicitadas.
- Depois de conferir as imagens, execute `npm.cmd run slides`. Os dois PowerPoints editáveis ficam em apresentacao.
- Para atualizar os PDFs, abra cada PPTX no PowerPoint e use Exportar para PDF. scripts/export.ps1 é a opção de automação local para ambientes com execução de scripts habilitada. A política deste Windows bloqueou o arquivo PS1. Os comandos de exportação foram executados diretamente via PowerPoint COM.
- As renderizações dos slides ficam em documentacao. As imagens de revisão site.png, comercial.png e visual.png podem ser refeitas com scripts/proof.cjs, passando diretório de imagens e nome de saída sem extensão.
- Os arquivos estáticos do site são index.html, privacidade.html, config.js, assets e branding. As pastas comerciais e de desenvolvimento são internas.

## Edição e cuidados

Em config.js, mantenha DEMO_MODE ativo. O WhatsApp é simulado. O formulário sempre funciona apenas localmente e descarta o conteúdo após validação. Google Maps abre em outra aba por escolha do visitante. Não há rastreadores ou mapa incorporado. O endereço foi fornecido no briefing e a posição do marcador precisa de confirmação. Noindex permanece no HTML. A identificação do autor é controlada por credito. Os dados de contato do desenvolvedor são telefoneAutor e emailAutor. Não confundir com os campos do escritório. Não coloque segredos no arquivo.

Dados, textos principais, tópicos, perguntas e valores estão em config.js. Rótulos fixos, metadados, artes e textos específicos dos slides ficam nos respectivos arquivos HTML, SVG e scripts/slides.mjs. O site usa fontes locais. Os slides usam Georgia e Arial para compatibilidade no PowerPoint. Os mockups e a marca são imagens. Títulos, textos e condições são editáveis.

Antes de uso público, confirmar nome, razão social, endereço, contato, registro profissional, formação, especializações, biografia, fotografia autorizada, e-mail e modalidades. Aprovar jornada, temas, prévias de artigos, identidade, política de privacidade e dados do responsável pelo tratamento. Os textos são sugestões editoriais sem parecer jurídico. Não há autenticação, backend, agenda ou painel.

## Referências consultadas em 20/12/2026

- [Publicidade profissional e caráter informativo, OAB](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021)
- [LGPD, especialmente finalidade e necessidade](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- [Licença Pexels](https://help.pexels.com/hc/en-us/articles/360042295174-What-is-the-license-of-the-photos-and-videos-on-Pexels). Imagens ilustrativas sem atribuição ao imóvel real. Originais usados no processamento em scripts/originais. [Biblioteca](https://images.pexels.com/photos/1290141/pexels-photo-1290141.jpeg), [sala](https://images.pexels.com/photos/245240/pexels-photo-245240.jpeg), [estantes](https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg), [livros](https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg) e [escritório](https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg).
- Licenças de fontes e Lucide em documentacao.

## Validação

Edge com Playwright em 1920×1080, 1366×768, 1024×768, 768×1024, 430×932, 390×844 e 360×800. Verificações de largura, links internos, imagens, erros de console, navegação, acordeões via teclado, simulação de WhatsApp, formulário, armazenamento do navegador e requisições. Correções realizadas no ícone do acordeão, folga dos botões móveis, expressão de telefone e favicon da política. A validação não incluiu dispositivos físicos nem Safari.
