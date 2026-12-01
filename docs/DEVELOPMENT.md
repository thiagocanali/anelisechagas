# Guia de desenvolvimento

## Sobre o projeto

Site institucional de apresentação profissional da psicóloga Anelise Chagas. O projeto reúne informações sobre a atuação, a abordagem e os canais de contato.

Este repositório é público e não deve armazenar prontuários, anamneses, dados pessoais ou informações de saúde de pacientes.

## Tecnologias

- Vue 3
- Vue CLI 5
- JavaScript
- CSS
- ESLint

## Requisitos

- Node.js 20 (LTS recomendado)
- npm

## Instalação

```bash
npm ci
```

## Desenvolvimento local

```bash
npm run serve
```

O Vue CLI exibirá no terminal o endereço local para acessar a aplicação.

## Validação

Verifique os padrões de código:

```bash
npm run lint
npm test
```

Gere a versão de produção:

```bash
npm run build
node scripts/check-build.cjs
```

Os arquivos compilados são gerados no diretório `dist/`.

## Estrutura principal

```text
public/
  index.html
  favicon.ico
src/
  components/
    AboutSection.vue
    ContactSection.vue
    HeaderSection.vue
    ServicesSection.vue
  App.vue
  main.js
  style.css
vue.config.js
babel.config.js
package.json
```

## Integração contínua

O workflow `.github/workflows/validate.yml` instala as dependências com `npm ci` e executa lint, testes de contrato, build, verificação dos assets e auditoria de dependências de produção em pull requests e pushes para `main`.

## Publicação

Os previews devem seguir a política em [VERCEL-DEPLOYMENT-POLICY.md](VERCEL-DEPLOYMENT-POLICY.md). O domínio e as regras de publicação em produção devem ser confirmados nas configurações do projeto Vercel.

## Privacidade e segurança

Este projeto é exclusivamente institucional. Não coloque aqui dados clínicos, documentos de pacientes, credenciais ou informações pessoais sensíveis.

Uma futura plataforma clínica deve ser separada do site público e projetada com autenticação, controle de acesso, armazenamento seguro, política de retenção e avaliação de conformidade com a LGPD e as normas profissionais aplicáveis.

## Validação responsiva

Além dos testes de contrato, confira no navegador as larguras de 320, 375 e 768 px e zoom de 400% em uma janela de 1280 px. Verifique ausência de rolagem horizontal, navegação por teclado, links de contato e leitura do título em ambos os temas. Os testes de código não substituem essa inspeção visual.
