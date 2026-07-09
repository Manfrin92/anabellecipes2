import { Recipe } from "@/models/recipe";

export const initialRecipes: Recipe[] = [
  {
    id: "1",
    title: "Torta de Maca da Vovo",
    description:
      "Um classico favorito da familia com massa crocante e macas bem temperadas.",
    ingredients: [
      "3 macas medias",
      "2 xicaras de farinha",
      "150g de manteiga",
      "1/2 xicara de acucar",
      "1 colher de cha de canela",
    ],
    steps: [
      "Pre-aqueca o forno a 180C.",
      "Misture farinha, manteiga e acucar ate formar uma massa.",
      "Forre uma forma com metade da massa.",
      "Adicione as macas fatiadas com canela.",
      "Cubra com o restante da massa e asse por 40 minutos.",
    ],
  },
  {
    id: "2",
    title: "Salada de Quinoa",
    description:
      "Receita leve e refrescante com vegetais crocantes e molho citrico.",
    ingredients: [
      "1 xicara de quinoa cozida",
      "1 pepino picado",
      "1 tomate picado",
      "1/2 cebola roxa",
      "Suco de 1 limao",
    ],
    steps: [
      "Cozinhe a quinoa e deixe esfriar.",
      "Misture os vegetais em uma tigela grande.",
      "Adicione a quinoa.",
      "Tempere com limao, sal e azeite.",
      "Sirva gelada.",
    ],
  },
  {
    id: "3",
    title: "Ensopado de Carne",
    description:
      "Carne macia cozida lentamente com vegetais em caldo saboroso.",
    ingredients: [
      "900g de acem em cubos",
      "4 cenouras",
      "450g de batatas",
      "2 cebolas",
      "1L de caldo de carne",
    ],
    steps: [
      "Sele a carne em fogo alto.",
      "Refogue cebola e cenoura.",
      "Adicione caldo, batata e carne.",
      "Cozinhe em fogo baixo por 2 horas.",
      "Ajuste o sal e sirva quente.",
    ],
  },
];
