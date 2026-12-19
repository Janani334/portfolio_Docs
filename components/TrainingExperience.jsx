import { trainingExperience } from "@/lib/data";

export default function TrainingExperience() {
  return (
    <section id="training">
      <h2 className="title">Training & Experience</h2>

      <div className="timeline">
        {trainingExperience.map((item) => (
          <div className="tl-item card glass" key={item.organization}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                flexWrap: "wrap",
                marginBottom: 16,
              }}
            >
              {item.logo && (
                <img
                  src={item.logo}
                  alt={`${item.organization} logo`}
                  style={{
                    height: 64,
                    width: "auto",
                    background: "#fff",
                    padding: "6px 14px",
                    borderRadius: 10,
                  }}
                />
              )}

              <div>
                <h3 style={{ fontSize: "1.6rem", margin: 0 }}>
                  {item.organization}
                </h3>
                <p
                  style={{
                    fontSize: "1.15rem",
                    fontWeight: 600,
                    margin: "4px 0",
                  }}
                >
                  {item.role}
                </p>
                <p className="mono tag" style={{ fontSize: "0.95rem", margin: 0 }}>
                  {item.duration}
                </p>
              </div>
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