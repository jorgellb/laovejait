/**
 * Orange patch cord that runs down the left margin of the home page, past a
 * jack at the top of every section. Only drawn on screens of 1400 px and up;
 * it grows with the scroll where scroll-driven animations exist.
 */
export function PageCable({ children }: { children: React.ReactNode }) {
  return (
    <div className="has-page-cable relative">
      <span aria-hidden="true" className="page-cable" />
      {children}
    </div>
  );
}
