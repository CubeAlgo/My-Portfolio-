import { achievements } from '../content';

export function Achievement() {
  return (
    <div className="achievements">
      <h4 className="micro">Achievements</h4>
      <ul className="awards">
        {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
      </ul>
    </div>
  );
}
