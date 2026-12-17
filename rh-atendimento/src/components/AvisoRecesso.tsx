/**
 * Faixa temporária: recesso de fim de ano do RH.
 *
 * Ela some sozinha. A partir de FIM (04/01/2027, 00h de Brasília) o componente
 * não desenha mais nada - ninguém precisa lembrar de tirar o aviso do ar.
 * Para encerrar antes, mude FIM; para remover de vez, apague este arquivo e a
 * linha que o chama em src/app/abrir/page.tsx.
 */

// -03:00 é o fuso de Brasília; sem horário de verão desde 2019.
const INICIO = Date.parse("2026-12-01T00:00:00-03:00");
const FIM = Date.parse("2027-01-04T00:00:00-03:00");

export function avisoRecessoVisivel(agora: number = Date.now()): boolean {
  return agora >= INICIO && agora < FIM;
}

export function AvisoRecesso() {
  if (!avisoRecessoVisivel()) return null;

  return (
    <aside className="mb-8 overflow-hidden rounded-xl border border-tea-ambar-200 bg-tea-ambar-50">
      <div className="h-1.5 w-full bg-tea-ambar-500" aria-hidden />
      <div className="flex gap-3 p-5">
        <span aria-hidden className="text-xl leading-none">
          🎄
        </span>
        <div>
          <p className="font-bold text-tea-ambar-800">Recesso de fim de ano</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            Devido ao recesso de final de ano, o time de RH estará ausente a partir do dia{" "}
            <strong className="text-slate-900">19/12/2026</strong> e com retorno previsto para o dia{" "}
            <strong className="text-slate-900">04/01/2027</strong>. Com isso, todos os chamados
            abertos nesse período terão retorno entre os dias{" "}
            <strong className="text-slate-900">04/01/2027</strong> e{" "}
            <strong className="text-slate-900">08/01/2027</strong>.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Agradecemos a compreensão e desejamos boas festas! 💙
          </p>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Você pode registrar sua solicitação normalmente: ela fica guardada com protocolo e entra
            na fila do retorno.
          </p>
        </div>
      </div>
    </aside>
  );
}
