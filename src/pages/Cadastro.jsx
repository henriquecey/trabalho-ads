import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../services/firebaseConfig";
import { Link } from "react-router-dom";

function Cadastro() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function cadastrar() {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      const user = userCredential.user;

      await setDoc(doc(db, "usuarios", user.uid), {
        uid: user.uid,
        nome,
        sobrenome,
        dataNascimento,
        email
      });

      alert("Usuário cadastrado com sucesso!");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div>
      <h1>Cadastro</h1>

      <input
        type="text"
        placeholder="Nome"
        onChange={(e) => setNome(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Sobrenome"
        onChange={(e) => setSobrenome(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        onChange={(e) => setDataNascimento(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Senha"
        onChange={(e) => setSenha(e.target.value)}
      />

      <br /><br />

      <button onClick={cadastrar}>Cadastrar</button>

      <p>
        Já possui conta? <Link to="/">Login</Link>
      </p>
    </div>
  );
}

export default Cadastro;