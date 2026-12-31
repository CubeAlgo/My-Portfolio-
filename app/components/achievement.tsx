import { achievements } from '../content';

export function Achievement() {
  return (
    <div className="achievements">
      <h4 className="micro">Achievements</h4>
      <ul className="awards">
        {achievements.map(({ year, contest, result }) => (
          <li key={contest}>
            <span className="micro">{year}</span>
            <strong>{contest}</strong>
            <span className="micro">{result}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
