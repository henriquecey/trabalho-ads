import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebaseConfig";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const navigate = useNavigate();

  async function logar() {
    try {
      await signInWithEmailAndPassword(auth, email, senha);

      navigate("/principal");
    } catch (error) {
      alert("Usuário não cadastrado");
    }
  }

  return (
    <div>
      <h1>Login</h1>

      <input
        type="email"
        placeholder="Digite seu email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Digite sua senha"
        onChange={(e) => setSenha(e.target.value)}
      />

      <br /><br />

      <button onClick={logar}>Entrar</button>

      <p>
        Não possui conta? <Link to="/cadastro">Cadastrar</Link>
      </p>
    </div>
  );
}

export default Login;