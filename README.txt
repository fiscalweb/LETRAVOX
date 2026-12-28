LETRAVOX — INSTALAÇÃO NO GITHUB PAGES

1. Crie um repositório público chamado: letravox
2. Extraia este ZIP.
3. Envie TODOS os arquivos e pastas diretamente para a raiz do repositório (não envie a pasta "letravox" como uma subpasta).
4. No GitHub, entre em Settings > Pages.
5. Em Build and deployment, escolha Deploy from a branch.
6. Escolha a branch main (ou principal, se esse for o nome) e a pasta / (root). Salve.
7. O endereço será https://SEU-USUARIO.github.io/letravox/

CONFIGURAR A BUSCA DE VÍDEOS DO YOUTUBE
A busca e o player incorporado precisam de uma chave da YouTube Data API v3:
- Abra https://console.cloud.google.com/
- Crie um projeto e ative YouTube Data API v3.
- Crie uma API key.
- Restrinja a chave por HTTP referrers para o endereço do seu site e por API para YouTube Data API v3.
- Abra config.js e substitua COLE_SUA_CHAVE_DA_YOUTUBE_DATA_API_AQUI pela chave.
A chave ficará visível no código público. Nunca use credenciais privadas. Configure limites e restrições no Google Cloud.

LETRAS DAS MÚSICAS
O site NÃO copia letras automaticamente de outros sites. Letras completas são protegidas por direitos autorais. Para exibi-las, será necessário contratar/integrar uma API ou catálogo que conceda licença de exibição para o seu site, ou obter autorização dos titulares. O espaço já está preparado para essa integração.

ACHADINHOS DA SHOPITA
Os 10 links de afiliado enviados foram inseridos. Como os prints não fornecem URLs diretas das fotos, os cartões usam ilustrações/ícones temporários e alguns preços vistos nos prints. Confirme os preços atuais e substitua os ícones por imagens oficiais autorizadas quando tiver URLs de imagem. Os preços podem mudar na Shopee.

GOOGLE
O sitemap e robots.txt estão incluídos. Troque SEU-USUARIO pelo seu nome de usuário do GitHub em:
- index.html (canonical e dados estruturados)
- robots.txt
- sitemap.xml
Depois publique e cadastre o endereço no Google Search Console. O sitemap ajuda o Google a descobrir URLs, mas não garante indexação nem primeira página. Busca feita dentro do site não cria automaticamente uma página indexável para cada termo.

IMPORTANTE
GitHub Pages hospeda arquivos estáticos. Integração de letras licenciadas, catálogo dinâmico indexável, gestão de anúncios e automação mais avançada podem exigir serviços externos/backend.
