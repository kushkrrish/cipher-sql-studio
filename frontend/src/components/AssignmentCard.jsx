import { useNavigate } from "react-router-dom"

const Assignmentcard = ({ assignment, index }) => {
    const navigate = useNavigate();
    return (
        <div className="acard" onClick={() => navigate(`/attempt/${assignment._id}`)}>
            <div className="acard__top">
                <span className={`tag tag--${assignment.description.toLowerCase()}`}>
                    ● {assignment.description}
                </span>
                <span className="acard__num">#{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="acard__title">{assignment.title}</h3>
            <p className="acard__question">{assignment.question}</p>

            <div className="acard__bottom">
                <div className="acard__tables">
                    {assignment.sampleTables?.map((t, i) => (
                        <span key={i} className="tbl-chip">{t.tableName}</span>
                    ))}
                </div>
                <span className="acard__cta">Attempt →</span>
            </div>
        </div>
    )
};

export default Assignmentcard;