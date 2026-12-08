/** Cuatro tornillos de chapa en las esquinas de un panel o un equipo. */
export function Screws() {
  return (
    <>
      <span aria-hidden="true" className="screw top-2 left-2" />
      <span aria-hidden="true" className="screw top-2 right-2" />
      <span aria-hidden="true" className="screw bottom-2 left-2" />
      <span aria-hidden="true" className="screw right-2 bottom-2" />
    </>
  );
}
