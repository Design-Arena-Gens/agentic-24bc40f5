export default function Page() {
  return (
    <main className="viewport">
      <section className="slide">
        <div className="label">YOI ME</div>
        <div className="frame">
          <div className="grid grid-top">
            <div className="block thick" />
            <div className="block thin" />
            <div className="block thin muted" />
            <div className="block thin muted" />
            <div className="block thin" />
            <div className="block dots" />
          </div>
          <div className="grid grid-mid">
            <div className="cluster">
              <div className="cluster-col">
                <div className="tile focus" />
                <div className="tile muted" />
                <div className="tile muted" />
              </div>
              <div className="cluster-col">
                <div className="tile muted" />
                <div className="tile focus" />
                <div className="tile muted" />
              </div>
              <div className="cluster-col">
                <div className="tile muted" />
                <div className="tile muted" />
                <div className="tile focus" />
              </div>
            </div>
            <div className="divider" />
            <div className="insight">
              <div className="pillar" />
              <div className="bars">
                <div className="bar" />
                <div className="bar short" />
                <div className="bar" />
                <div className="bar short" />
                <div className="bar" />
                <div className="bar short" />
              </div>
            </div>
          </div>
          <div className="grid grid-bottom">
            <div className="capsule" />
            <div className="band" />
            <div className="band muted" />
            <div className="band" />
            <div className="band muted" />
            <div className="tags">
              <span className="tag" />
              <span className="tag" />
              <span className="tag" />
            </div>
          </div>
          <div className="halo">
            <div className="halo-ring" />
            <div className="halo-dot" />
          </div>
        </div>
      </section>
    </main>
  );
}
