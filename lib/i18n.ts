export const translations = {
  appTitle: "Anabellecipes",
  listTitle: "O que vamos cozinhar hoje?",
  listSearchPlaceholder: "Pesquisar receita...",
  listEmpty: "Nenhuma receita encontrada.",
  listLoading: "Carregando receitas...",
  listError: "Nao foi possivel carregar as receitas.",
  newRecipe: "Nova Receita",
  detailsIngredients: "Ingredientes",
  detailsPreparation: "Preparo",
  detailsEdit: "Editar",
  detailsDelete: "Excluir Receita",
  detailsLoading: "Carregando receita...",
  detailsError: "Nao foi possivel carregar a receita.",
  detailsNotFound: "Receita nao encontrada.",
  formCreateTitle: "Criar Nova Receita",
  formEditTitle: "Editar Receita",
  formTitleLabel: "Nome da Receita",
  formDescriptionLabel: "Descricao",
  formIngredientsLabel: "Ingredientes",
  formStepsLabel: "Passos de Preparacao",
  formTitlePlaceholder: "ex: Massa de Domingo da Vovo",
  formDescriptionPlaceholder: "Conte um resumo breve da receita...",
  formIngredientsPlaceholder: "Insira um ingrediente por linha",
  formStepsPlaceholder: "Insira cada passo em uma nova linha",
  formSave: "Salvar Receita",
  formCancel: "Cancelar",
  formLoading: "Salvando...",
  validationTitle: "O titulo e obrigatorio.",
  validationDescription: "A descricao e obrigatoria.",
  validationIngredients: "Informe ao menos um ingrediente.",
  validationSteps: "Informe ao menos um passo.",
  back: "Voltar",
};

export type TranslationKey = keyof typeof translations;

export function t(key: TranslationKey): string {
  return translations[key];
}
