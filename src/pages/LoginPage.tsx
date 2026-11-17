import { useState } from "react";
import type { FC, SubmitEvent } from "react";
import axios from "axios";
import { Alert, Button, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { ROUTES } from "../Routes";
import type { AppDispatch, RootState } from "../store";
import { setUser } from "../slices/userSlice";

// Авторизация — только axios, без кодогенерации и thunk; состояние передаётся в Redux вручную
export const LoginPage: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);

  const send = async (url: string) => {
    if (!username || !password) return;
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(url, { username, password });
      dispatch(setUser(response.data.username));
      navigate(ROUTES.GRID);
    } catch {
      setError(url.endsWith("register") ? "Логин уже занят" : "Неверный логин или пароль");
    } finally {
      setLoading(false);
    }
  };

  // уже вошёл — форма входа не нужна
  if (isAuthenticated) return <Navigate to={ROUTES.GRID} replace />;

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    send("/api/users/login");
  };

  return (
    <main className="main-gird">
      <h1 className="page-title">Вход</h1>
      <Form className="page-form" onSubmit={handleSubmit}>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form.Group className="mb-3">
          <Form.Label>Логин</Form.Label>
          <Form.Control value={username} onChange={(event) => setUsername(event.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Пароль</Form.Label>
          <Form.Control type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </Form.Group>
        <Button type="submit" className="page-button" disabled={loading}>
          Войти
        </Button>
        <Button
          type="button"
          variant="outline-primary"
          className="page-button"
          disabled={loading}
          onClick={() => send("/api/users/register")}
        >
          Зарегистрироваться
        </Button>
      </Form>
    </main>
  );
};
