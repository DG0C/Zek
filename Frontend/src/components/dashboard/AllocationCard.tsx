export default function AllocationCard() {
  return (
    <section className="allocation-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Portfolio allocation</h2>
          <p>By property type</p>
        </div>
      </div>
      <div className="allocation-ring">
        <span>
          <strong>4</strong>properties
        </span>
      </div>
      <ul>
        <li>
          <i className="allocation-one" />
          <span>Residential</span>
          <strong>52%</strong>
        </li>
        <li>
          <i className="allocation-two" />
          <span>Vacation rental</span>
          <strong>30%</strong>
        </li>
        <li>
          <i className="allocation-three" />
          <span>Commercial</span>
          <strong>18%</strong>
        </li>
      </ul>
    </section>
  )
}
