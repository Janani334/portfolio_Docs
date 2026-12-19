
import { trainingExperience } from "@/lib/data";

export default function TrainingExperience() {
  return (
    <section id="training">
      <h2 className="title">Training & Experience</h2>

      <div className="timeline">
        {trainingExperience.map((item) => (
          <div className="tl-item card glass" key={item.organization}>
            <p className="mono tag">{item.duration}</p>
            <h3>{item.role}</h3>
            <p>{item.organization}</p>

            <ul>
              {item.description.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
