import { formatDistanceToNowStrict } from 'date-fns'
import { Link } from 'react-router-dom'
import { usePlants } from '../state/PlantContext.jsx'
import { getPlantTasks } from '../utils/tasks.js'
import { plantLook } from '../utils/look.js'
import Mascot from './Mascot.jsx'
import { ArrowIcon, TaskIcon, TrashIcon } from './Icons.jsx'

export default function PlantCard({ plant }) {
  const { dispatch, now } = usePlants()
  const tasks = getPlantTasks(plant, now)
  const anyOverdue = tasks.some((t) => t.status === 'overdue')
  const look = plantLook(plant)

  return (
    <div className={`card plant-card ${anyOverdue ? 'card--danger' : ''}`}>
      {plant.photo ? (
        <img className="plant-photo" src={plant.photo} alt={plant.name} />
      ) : (
        <div className="plant-icon-header">
          <Mascot mood={anyOverdue ? 'thirsty' : 'happy'} {...look} size={190} title={`${plant.name} the plant`} />
        </div>
      )}
      <div className="row-between plant-card-head">
        <div>
          <h3>{plant.name}</h3>
          <p className="text-muted small">{plant.type || 'No type set'}</p>
        </div>
        <span className={`badge ${anyOverdue ? 'badge--danger' : 'badge--ok'}`}>{anyOverdue ? 'Thirsty!' : 'Happy'}</span>
      </div>

      <ul className="card-tasks small">
        {tasks.map((t) => (
          <li key={t.key} className={t.status === 'overdue' ? 'text-danger' : ''}>
            <span><TaskIcon task={t.key} width={20} height={20} /> {t.label} {formatDistanceToNowStrict(t.dueDate, { addSuffix: true })}</span>
            <button
              className="btn btn-sm"
              onClick={() => dispatch({ type: 'LOG_TASK', payload: { id: plant.id, task: t.key } })}
              aria-label={`Mark ${t.label} done for ${plant.name}`}
            >
              Done
            </button>
          </li>
        ))}
      </ul>

      <div className="card-foot">
        <button
          className="round-btn round-btn--danger"
          onClick={() => {
            if (window.confirm(`Delete ${plant.name}? This cannot be undone.`)) {
              dispatch({ type: 'DELETE_PLANT', payload: { id: plant.id } })
            }
          }}
          aria-label={`Delete ${plant.name}`}
          title="Delete"
        >
          <TrashIcon width={20} height={20} />
        </button>
        <Link to={`/plants/${plant.id}`} className="round-btn" aria-label={`Details for ${plant.name}`} title="Details">
          <ArrowIcon width={22} height={22} />
        </Link>
      </div>
    </div>
  )
}
