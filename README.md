# Norte Terminais · formação de preço do transporte de containers

Versão web da planilha "NORTE TERMINAIS - TRANSPORTE DE CONTAINERS". Todos os valores
podem ser editados e os resultados recalculam na hora.

São HTML, CSS e JavaScript puros, sem dependências e sem build.

## Abas

- **Resumo:** custo por viagem, frete recomendado, lucro mensal, saldo da operação via terminal, composição do custo e avisos.
- **Custo por viagem:** operação (cavalos, entregas/dia, dias, km), custos fixos e variáveis, formação de preço e simulação do frete praticado.
- **Operação via terminal:** receitas (armazenagem, locação, transbordo, handling) e custos (empilhadeira, puxada, aluguel de containers, impostos).
- **Equipe:** salários, encargos, benefícios, custo mensal e custo por hora de cada função.
- **Encargos sociais:** grupos A, B, C e D, com o total aplicado sobre os salários.
- **Proposta:** monta a proposta comercial para o cliente (dados do cliente, itens puxados das outras abas, condições) e baixa em PDF. Custos e margem aparecem só na tela, no quadro "Só para você", e não vão para o PDF.

## Onde ficam os dados

- **`valores-padrao.js`** tem os valores iniciais, tirados da planilha. O app sempre abre com eles. Para mudar o ponto de partida de todo mundo, edite esse arquivo e publique de novo.
- O que cada pessoa altera fica salvo no navegador dela (localStorage) e tem prioridade sobre os valores iniciais. **Restaurar padrão** volta aos valores do `valores-padrao.js`.
- **Exportar valores** baixa um `.json` com o cenário atual. **Importar valores** carrega esse arquivo de volta.

## Celular

O layout se adapta a telas pequenas:
- as tabelas viram cartões;
- os campos abrem o teclado numérico e aceitam vírgula;
- uma barra fixa no rodapé mostra custo por viagem, frete recomendado e lucro previsto enquanto você edita.

No celular, dá para usar **"Adicionar à tela inicial"** para abrir como um app.

## Rodar localmente

Abra o `index.html` no navegador. Não precisa de servidor.

## Publicar no GitHub Pages

```bash
git init
git add .
git commit -m "Calculadora de custos Norte Terminais"
git branch -M main
git remote add origin git@github.com:SEU-USUARIO/norte-terminais.git
git push -u origin main
```

Depois, no GitHub: **Settings → Pages → Source: Deploy from a branch → main / (root)**.

> Atenção: no plano gratuito, o GitHub Pages fica **público**, mesmo que o repositório seja privado.
> Como o app já vem com os valores da planilha, qualquer pessoa com o link verá esses números.
