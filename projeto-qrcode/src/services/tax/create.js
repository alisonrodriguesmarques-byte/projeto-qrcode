import prompt from "prompt";
import calculateTax from "./calculate.js";

export default async function createTax() {
  prompt.get(
    [
      {
        name: "value",
        description: "Digite o valor",
        required: true,
      },
      {
        name: "tax",
        description: "Digite a taxa (%)",
        required: true,
      },
    ],
    (err, result) => {
      if (err) {
        console.log("Erro:", err);
        return;
      }

      const value = Number(result.value);
      const taxPercent = Number(result.tax);

      const calc = calculateTax(value, taxPercent);

      console.log("\nResultado:");
      console.log(`Valor original: R$ ${calc.value}`);
      console.log(`Taxa: ${calc.taxPercent}%`);
      console.log(`Valor da taxa: R$ ${calc.tax}`);
      console.log(`Total com taxa: R$ ${calc.total}`);
    }
  );
}