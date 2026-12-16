import type { SystemMap as SystemMapData } from '../data/projects'

const Connector = () => <span aria-hidden="true" className="mx-auto block h-5 w-px bg-gold sm:h-7" />

/** Diagram of a system's parts, used in place of a screenshot. */
export default function SystemMap({ map }: { map: SystemMapData }) {
  const { users, application, database, analysis, outcome } = map
  const box = 'grid place-items-center border py-2.5 text-center leading-tight max-sm:px-1 sm:px-3'
  const lastRow = 'grid grid-cols-[1fr_1.25rem_1fr] sm:grid-cols-[1fr_2.5rem_1fr]'
  return (
    <div
      role="img"
      aria-label={`System diagram. ${users.join(', ')} use the ${application.name.toLowerCase()}, covering ${application.modules
        .join(', ')
        .toLowerCase()}. It stores data in a ${database}, analysed with ${analysis} to give ${outcome.toLowerCase()}.`}
      className="mx-auto w-full max-w-[34rem] font-display text-[0.6875rem] font-medium sm:text-sm"
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {users.map((user) => (
          <div key={user}>
            <div className={`${box} border-[#4a4a4a] text-[#d0d0d0]`}>{user}</div>
            <Connector />
          </div>
        ))}
      </div>
      <div className="border border-gold p-3 sm:p-4">
        <p className="text-center font-semibold text-gold">{application.name}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {application.modules.map((module) => (
            <div key={module} className={`${box} border-transparent bg-[#242424]`}>
              {module}
            </div>
          ))}
        </div>
      </div>
      <div className={lastRow}>
        <Connector />
      </div>
      <div className={`${lastRow} items-center`}>
        <div className={`${box} border-gold bg-gold font-semibold text-ink`}>{database}</div>
        <span aria-hidden="true" className="h-px bg-gold" />
        <div className={`${box} border-[#4a4a4a]`}>{analysis}</div>
      </div>
      <div className={lastRow}>
        <div className="col-start-3">
          <Connector />
          <div className={`${box} border-[#4a4a4a]`}>{outcome}</div>
        </div>
      </div>
    </div>
  )
}
