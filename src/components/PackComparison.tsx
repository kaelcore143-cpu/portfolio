import { comparisonRows, packs } from "@/content/offers";
import { Icon } from "./Icon";

/** Tabla comparativa de paquetes. En móvil se desplaza horizontalmente. */
export function PackComparison() {
  return (
    <div className="compare-wrap reveal" role="region" aria-label="Tabla comparativa de paquetes" tabIndex={0}>
      <table className="compare-table">
        <caption className="visually-hidden">Comparación de los paquetes Kael Core (precios aproximados)</caption>
        <thead>
          <tr>
            <th scope="col">Incluye</th>
            {packs.map((p) => (
              <th scope="col" key={p.id} className={p.featured ? "is-featured" : undefined}>
                <span className="mono compare-num">{p.number}</span>
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.values.map((v, i) => (
                <td key={packs[i]?.id ?? i} className={packs[i]?.featured ? "is-featured" : undefined}>
                  {v === true ? (
                    <>
                      <Icon name="check" className="compare-yes" />
                      <span className="visually-hidden">Incluido</span>
                    </>
                  ) : v === false ? (
                    <>
                      <Icon name="minus" className="compare-no" />
                      <span className="visually-hidden">No incluido</span>
                    </>
                  ) : (
                    v
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Precio aprox.</th>
            {packs.map((p) => (
              <td key={p.id} className={p.featured ? "is-featured" : undefined}>
                <span className="compare-price">≈{p.price}</span>
                <span className="mono compare-currency"> {p.currency}</span>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
