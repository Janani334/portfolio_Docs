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

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                margin: "8px 0",
              }}
            >
              {item.logo && (
                <img
                  src={item.logo}
                  alt={`${item.organization} logo`}
                  style={{
                    height: 36,
                    width: "auto",
                    background: "#fff",
                    padding: "4px 10px",
                    borderRadius: 8,
                  }}
                />
              )}
              <p style={{ margin: 0 }}>{item.organization}</p>
            </div>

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