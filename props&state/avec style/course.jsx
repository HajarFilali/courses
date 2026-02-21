import { useState } from "react"
import { courses, participants } from "./data"

export default function Course() {
    const [index, setIndex] = useState(0)
    const [list, setList] = useState(participants)
    const [db, setDb] = useState("none")
    const [nm, setNm] = useState("")
    const [idp, setIdp] = useState("")
    const [idc, setIdc] = useState("")

    const course = courses[index]
    const r1 = course.categorie === "H"
    const r2 = course.categorie === "F"

    const T = list.filter((x) => course.id === x.idCourse)

    function premier() {
        setIndex(0)
    }
    function suivant() {
        if (index < courses.length - 1) setIndex(index + 1)
    }
    function precedent() {
        if (index > 0) setIndex(index - 1)
    }
    function dernier() {
        setIndex(courses.length - 1)
    }

    const supprimer = (id) => {
        setList(list.filter((x) => x.id !== id))
    }

    function nouveau() {
        setDb("block")
        setNm("")
    }
    function cancel() {
        setDb("none")
    }

    const idmax = list.length ? Math.max(...list.map((x) => x.id)) + 1 : 0
    function ajouter() {
        setList([
            ...list,
            {
                id: idmax,
                nom: nm || "Anonyme",
                idCourse: course.id,
            },
        ])
        setDb("none")
        setNm("")
    }

    // thème selon catégorie
    const theme =
        course.categorie === "H"
            ? { bg: "#eaf4ff", accent: "#0d6efd", text: "#073b7a" }
            : { bg: "#fff0f6", accent: "#d63384", text: "#6f1240" }

    const styles = {
        page: {
            fontFamily: "Inter, Roboto, system-ui, -apple-system, 'Segoe UI', sans-serif",
            padding: 20,
            background: "#f6f8fa",
            minHeight: "100vh",
        },
        card: {
            background: theme.bg,
            borderRadius: 12,
            padding: 18,
            boxShadow: "0 6px 18px rgba(20,20,20,0.06)",
            color: theme.text,
            maxWidth: 900,
            margin: "0 auto 20px",
        },
        row: { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" },
        label: { fontWeight: 600, minWidth: 110 },
        input: {
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid rgba(0,0,0,0.12)",
            minWidth: 200,
            background: "white",
        },
        radioLabel: (active) => ({
            padding: "6px 10px",
            borderRadius: 8,
            background: active ? theme.accent : "transparent",
            color: active ? "white" : theme.text,
            fontWeight: active ? 700 : 500,
            border: active ? `1px solid ${theme.accent}` : "1px solid transparent",
        }),
        btn: {
            background: theme.accent,
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: 8,
            cursor: "pointer",
            marginLeft: 6,
        },
        ghostBtn: {
            background: "transparent",
            color: theme.accent,
            border: `1px solid ${theme.accent}`,
            padding: "8px 12px",
            borderRadius: 8,
            cursor: "pointer",
            marginLeft: 6,
        },
        table: {
            width: "100%",
            borderCollapse: "collapse",
            marginTop: 12,
            background: "white",
            borderRadius: 8,
            overflow: "hidden",
            boxShadow: "0 4px 12px rgba(10,10,10,0.04)",
        },
        th: { textAlign: "left", padding: "10px 12px", background: "#fafafa", fontSize: 14 },
        td: { padding: "10px 12px", borderTop: "1px solid #f0f0f0" },
        modal: {
            display: db,
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
        },
        modalCard: {
            background: "white",
            padding: 18,
            borderRadius: 12,
            minWidth: 320,
            maxWidth: 480,
        },
    }

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <h2 style={{ marginTop: 0 }}>Compétition d'athlétisme</h2>

                <div style={styles.row}>
                    <div style={styles.label}>Course ID</div>
                    <input style={styles.input} readOnly value={course.id} />
                    <div style={styles.label}>Distance</div>
                    <input style={styles.input} readOnly value={course.distance} />
                    <button style={styles.btn} onClick={nouveau}>
                        Nouveau participant
                    </button>
                </div>

                <div style={{ height: 12 }} />

                <div style={styles.row}>
                    <div style={styles.label}>Course Name</div>
                    <input style={{ ...styles.input, minWidth: 300 }} readOnly value={course.nom} />
                </div>

                <div style={{ height: 12 }} />

                <div style={styles.row}>
                    <div style={styles.label}>Catégorie</div>
                    <div style={styles.radioLabel(r1)}>Homme</div>
                    <div style={styles.radioLabel(r2)}>Femme</div>
                </div>

                <div style={{ height: 12 }} />

                <div style={{ display: "flex", gap: 8 }}>
                    <button style={styles.ghostBtn} onClick={premier}>
                        premier
                    </button>
                    <button style={styles.ghostBtn} onClick={suivant}>
                        suivant
                    </button>
                    <button style={styles.ghostBtn} onClick={precedent}>
                        precedent
                    </button>
                    <button style={styles.ghostBtn} onClick={dernier}>
                        dernier
                    </button>
                </div>
            </div>

            <div style={{ maxWidth: 900, margin: "0 auto" }}>
                <h3>Participants</h3>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Id Participant</th>
                            <th style={styles.th}>Nom</th>
                            <th style={styles.th}>Id course</th>
                            <th style={styles.th}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {T.map((x) => (
                            <tr key={x.id}>
                                <td style={styles.td}>{x.id}</td>
                                <td style={styles.td}>{x.nom}</td>
                                <td style={styles.td}>{x.idCourse}</td>
                                <td style={styles.td}>
                                    <button
                                        style={{ ...styles.ghostBtn, borderColor: "#e55353", color: "#e55353" }}
                                        onClick={() => supprimer(x.id)}
                                    >
                                        supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal nouveau participant */}
            <div style={styles.modal}>
                <div style={styles.modalCard}>
                    <h4>Nouveau participant</h4>
                    <div style={{ marginBottom: 8 }}>
                        <div style={{ marginBottom: 6, fontSize: 13 }}>ID Participant</div>
                        <input style={styles.input} readOnly value={idmax} />
                    </div>
                    <div style={{ marginBottom: 8 }}>
                        <div style={{ marginBottom: 6, fontSize: 13 }}>Nom</div>
                        <input
                            style={styles.input}
                            value={nm}
                            onChange={(e) => setNm(e.target.value)}
                            placeholder="Nom du participant"
                        />
                    </div>
                    <div style={{ marginBottom: 12 }}>
                        <div style={{ marginBottom: 6, fontSize: 13 }}>Id Cours</div>
                        <input style={styles.input} readOnly value={course.id} />
                    </div>

                    <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                        <button style={styles.ghostBtn} onClick={cancel}>
                            cancel
                        </button>
                        <button style={styles.btn} onClick={ajouter}>
                            ok
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}