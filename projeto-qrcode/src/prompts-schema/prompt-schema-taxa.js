import chalk from "chalk";

const promptSchemaTax = [
  {
    name: "value",
    description: chalk.yellow("Digite o valor (ex: 100)"),
    pattern: /^[0-9]+(\.[0-9]+)?$/,
    message: chalk.red.italic("Digite um número válido"),
    required: true,
  },
  {
    name: "tax",
    description: chalk.yellow("Digite a taxa em % (ex: 10)"),
    pattern: /^[0-9]+(\.[0-9]+)?$/,
    message: chalk.red.italic("Digite uma taxa válida"),
    required: true,
  },
];

export default promptSchemaTax;