import { GestionEtudiant } from "./GestionEtudiant";
// import { EnteteC } from "./classEntete";
import {Entete} from "./entete";

export function App(){
    return <div>
        <Entete titre="Gestion des etudiants"/>
        <GestionEtudiant/>
        {/* <EnteteC titre="hhhhhhhh"/> */}
    </div>
};