import { CountUp } from './CountUp';

export function DashboardDemo() {
  return (
    <div
      className="hero-art dashboard-demo"
      role="img"
      aria-label="Animated business dashboard preview showing sales, orders, stock and a low-stock alert"
    >
      <div className="dash-window">
        <aside className="dash-rail">
          <div className="dash-rail-logo">V</div>
          <span className="active" />
          <span />
          <span />
          <span />
          <span />
        </aside>
        <div className="dash-body">
          <div className="dash-topbar">
            <div className="dash-title">
              <b>Operations dashboard</b>
              <small>Live business overview</small>
            </div>
            <div className="dash-user">
              <i />
              Owner
            </div>
          </div>
          <div className="dash-metrics">
            <div className="dash-metric">
              <small>Sales today</small>
              <strong>
                <CountUp value={1250} prefix="$" />
              </strong>
              <em>↑ 12.5%</em>
            </div>
            <div className="dash-metric">
              <small>Open orders</small>
              <strong>
                <CountUp value={156} />
              </strong>
              <em>↑ 8.6%</em>
            </div>
            <div className="dash-metric warn">
              <small>Low stock</small>
              <strong>
                <CountUp value={12} />
              </strong>
              <em>needs attention</em>
            </div>
          </div>
          <div className="dash-panels">
            <div className="dash-panel">
              <div className="dash-panel-head">
                <span>Sales overview</span>
                <span>30 days</span>
              </div>
              <svg className="dash-chart" viewBox="0 0 320 150" aria-hidden="true">
                <defs>
                  <linearGradient id="dashArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#d8b25c" stopOpacity=".28" />
                    <stop offset="1" stopColor="#d8b25c" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="grid" d="M0 28H320M0 72H320M0 116H320" />
                <path
                  className="area"
                  d="M0 125L35 111 70 119 105 78 140 92 175 54 210 73 245 37 280 58 320 18V150H0Z"
                />
                <path
                  className="line"
                  d="M0 125L35 111 70 119 105 78 140 92 175 54 210 73 245 37 280 58 320 18"
                />
              </svg>
            </div>
            <div className="dash-panel">
              <div className="dash-panel-head">
                <span>Inventory</span>
                <span>Live</span>
              </div>
              <div className="stock-row">
                <div>
                  <b>Brake pads</b>
                  <small>42 units</small>
                </div>
                <i>In stock</i>
              </div>
              <div className="stock-row">
                <div>
                  <b>Oil filters</b>
                  <small>8 units</small>
                </div>
                <i className="low">Low</i>
              </div>
              <div className="stock-row">
                <div>
                  <b>Air filters</b>
                  <small>31 units</small>
                </div>
                <i>In stock</i>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="dash-note">
        <i />
        <span>
          <b>Stock alert</b>
          <br />
          Oil filters reached the reorder level.
        </span>
      </div>
    </div>
  );
}
