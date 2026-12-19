# VORTEX AI — pacote profissional aprimorado

Frontend estático do VORTEX AI, preparado para hospedagem e instalação como PWA em celulares. O `index.html` é a entrada principal e já contém a interface e os módulos do aplicativo.

## Publicar no Vercel
1. Extraia o ZIP.
2. Importe a pasta extraída como projeto no Vercel (ou envie os arquivos pelo fluxo de deploy manual).
3. Selecione **Other** como Framework Preset.
4. Deixe Build Command vazio e Output Directory como `.`.
5. Confirme que `index.html`, `manifest.webmanifest`, `sw.js`, os ícones, `assets/` e `vortex-mascote.mp4` estão na raiz/caminhos indicados.

Não há chaves de API embutidas. O pacote não foi publicado automaticamente nesta atualização.

## Recursos incluídos
- Interface visual refinada em estilo workspace moderno, inspirada em padrões de navegação de ChatGPT/Claude/Grok, sem copiar marcas ou interfaces proprietárias.
- Barra lateral desktop organizada, projetos fixados, navegação mobile por botão e gesto, mantendo os módulos e IDs existentes.
- Interface VORTEX em português, com navegação lateral, módulos de chat, pesquisa, imagens, documentos, criação de apps, projetos, agenda, integrações e laboratório.
- Logo original, vídeo de apresentação do mascote e identidade visual preservados.
- Menu lateral para celular com botão e gesto de abrir/fechar.
- PWA com manifesto, service worker, cache do shell, ícones PNG dedicados (incluindo Apple Touch Icon) e instalação pela tela inicial.
- Chat conectado ao Puter.js mediante autenticação do próprio provedor. O seletor e o comparador automático aceitam apenas modelos cujo identificador disponível esteja marcado com `:free`.
- Comparador automático: envia a mesma pergunta a dois modelos gratuitos selecionados, um após o outro, e exibe as duas respostas para avaliação.
- Prompt-base de qualidade: português do Brasil por padrão, transparência sobre incertezas, sem inventar fontes ou alegar ações não executadas.
- Histórico local de conversas e exportação Markdown; projetos, agenda, prompts, biblioteca e preferências continuam no armazenamento local do navegador.
- Ditado e leitura em voz alta por APIs do navegador quando suportadas.
- OCR no navegador usando Tesseract.js.
- Estúdio de imagens via serviço externo Pollinations, sujeito à disponibilidade e limites do serviço.
- Criador de aplicativo gera um HTML inicial para download; não publica automaticamente.
- Pesquisa abre buscadores externos; não é apresentada como pesquisa profunda com fontes verificadas.

## Gratuidade e segurança
O VORTEX não inclui chaves privadas, não escolhe automaticamente modelos pagos e não garante que provedores externos mantenham cotas gratuitas. Variantes `:free` podem ter limites, fila, indisponibilidade ou remoção pelo provedor. Confirme as condições diretamente no serviço antes de usar. O uso excedente pode ser cobrado pelo provedor conforme a conta conectada; o VORTEX não ativa compras ou assinaturas.

O PIN de perfil atual é local e não substitui autenticação de servidor. Conversas e dados pessoais ficam neste navegador e não sincronizam automaticamente entre dispositivos. Não coloque segredos ou credenciais em arquivos públicos.

## Limitações conhecidas
- Pesquisa profunda com rastreamento, síntese e citações verificáveis ainda requer backend/provedor apropriado.
- Agentes autônomos com ferramentas e execução segura no servidor ainda requerem backend.
- Geração de vídeo por IA permanece desativada por não haver provedor gratuito confirmado.
- Banco de dados multiusuário, sincronização entre dispositivos e autenticação de produção ainda não estão incluídos.
- Exportação avançada de PDF/DOCX/XLSX/PPTX e processamento de arquivos grandes ainda não estão incluídos.
- A comparação depende de dois modelos `:free` ativos e das cotas disponíveis no momento.

## Testes feitos nesta montagem
- Estrutura do ZIP e arquivos de entrada verificados.
- Sintaxe dos scripts inline validada com Node.js.
- Manifesto JSON validado.
- Verificação final de integridade do ZIP executada.

A autenticação Puter, as cotas dos modelos e o funcionamento em aparelhos iOS/Android precisam de teste real no navegador com uma conta do provedor.
