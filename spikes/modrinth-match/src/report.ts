export type ReportInput = {
  gameVersion: string;
  loaderName: string;
  jarCount: number;
  foundCount: number;
  notFound: readonly string[];
};

export function formatReport(input: ReportInput): string {
  const lines = [
    `Minecraft: ${input.gameVersion}`,
    `Loader: ${input.loaderName}`,
    `Jars: ${input.jarCount}`,
    `Encontrados no Modrinth: ${input.foundCount}`,
    `Não encontrados: ${input.notFound.length}`,
    "Não encontrados:",
    ...input.notFound.map((name) => `- ${name}`),
  ];
  return `${lines.join("\n")}\n`;
}
