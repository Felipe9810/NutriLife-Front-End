# NutriLife

Dashboard de diário alimentar criado com React, JavaScript, CSS e Chart.js.

## Executar localmente

```bash
npm install
npm run dev
```

O Vite mostra o endereço local no terminal. Para gerar a versão de produção, use `npm run build`.

## O que dá para fazer

- Registrar refeições e alimentos com quantidade em gramas.
- Calcular calorias e macronutrientes a partir dos valores nutricionais por 100 g informados.
- Acompanhar calorias, proteínas, carboidratos e gorduras no resumo do dia.
- Ajustar a meta diária e visualizar o progresso no gráfico Chart.js.
- Pesquisar e remover refeições. Os registros ficam salvos no `localStorage` do navegador.

Os valores nutricionais devem ser informados com base no rótulo ou na fonte de alimentos que você escolher; o app não consulta uma base externa.
