import { listetudiants, listfilieres } from "./data";
import { useState } from "react";

export function GestionEtudiant(){
    const [nm,setN] = useState("");
    const [pr,setP] = useState("");
    const [nt,setNote] = useState(0);
    const [fl,setF] = useState("Informatique");/* */
    const [l,setL] = useState(listetudiants);
    const Nb = l.filter(a => a.note >= 10).length;
    function Ajouter(){
        setL([...l, {nom:nm, prenom:pr, note:nt, filiere:fl}]);/* */
    }
    function Supprimer(N){
        setL(l.filter(a => a.nom != N));
    }

    return <div>
        <h1>Ajouter un etudiant</h1>
        <p>
            Nom de l'etudiant:
            <input type="text" onChange={(e)=> setN(e.target.value)}/>
        </p>
        <p>
            Prénom de l'etudiant:
            <input type="text" onChange={(e)=> setP(e.target.value)}/>
        </p>
        <p>
            Filière:
            <select onChange={(e)=> setF(e.target.value)}> {/* */}
                {listfilieres.map((x,i)=> <option key={i}>{x}</option>)}
            </select>
        </p>
        <p>
            Note:
            <input type="text" onChange={(e)=> setNote(e.target.value)}/>
        </p>
        <button onClick={Ajouter}>Ajouter</button>
        <h1>Listes des etudiants</h1>
        <div>
            <table border={1}>
                <tr>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Note</th>
                    <th>Filière</th>
                    <th>Action</th>
                </tr>
                {l.map((m,i)=>
                    <tr key={i}>
                        <td>{m.nom}</td>
                        <td>{m.prenom}</td>
                        <td>{m.note}</td>
                        <td>{m.filiere}</td>
                        <td>
                            <button onClick={()=>Supprimer(m.nom)}>Supprimer</button>
                        </td>
                    </tr> 
                )}
            </table>
        </div>
        <p>
            Nombre d'étudiants avec une moyenne suppéreur à 10:
            {Nb}
        </p>
    </div>
};