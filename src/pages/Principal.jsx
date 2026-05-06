import { useEffect, useState } from "react";
import { auth, db } from "../services/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";

function Principal() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    async function buscarDados() {
      const user = auth.currentUser;

      if (user) {
        const docRef = doc(db, "usuarios", user.uid);

        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUsuario(docSnap.data());
        }
      }
    }

    buscarDados();
  }, []);

  return (
    <div>
      <h1>Página Principal</h1>

      {usuario && (
        <div>
          <p>Nome: {usuario.nome}</p>
          <p>Sobrenome: {usuario.sobrenome}</p>
          <p>Data de nascimento: {usuario.dataNascimento}</p>
          <p>Email: {usuario.email}</p>
        </div>
      )}
    </div>
  );
}

export default Principal;