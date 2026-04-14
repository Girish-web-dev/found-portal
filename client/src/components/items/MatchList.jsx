import { Link } from "react-router-dom";

const MatchList = ({ matches }) => (
  <div className="match-list">
    {matches.map((match) => (
      <div key={match._id} className="match-card">
        <div>
          <span className="pill score">Match score {match.matchScore}</span>
          <h4>{match.title}</h4>
          <p>{match.location}</p>
        </div>
        <Link className="ghost-button" to={`/items/${match._id}`}>
          Open
        </Link>
      </div>
    ))}
  </div>
);

export default MatchList;
