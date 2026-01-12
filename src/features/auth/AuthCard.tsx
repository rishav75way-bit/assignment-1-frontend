import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Spinner } from "../../components/ui/Spinner";
import { useAuth } from "../../hooks/useAuth";
import { HttpError } from "../../lib/http";

type Mode = "login" | "signup";

export function AuthCard() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const title = useMemo(() => (mode === "login" ? "Welcome back" : "Create account"), [mode]);
  const subtitle = useMemo(
    () => (mode === "login" ? "Login to continue" : "Sign up to start uploading files"),
    [mode]
  );

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      if (mode === "signup") {
        await signup(email, password);
        setMode("login");
        setPassword("");
        setErrorMsg("Signup successful. Please login.");
        return;
      }

      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      if (err instanceof HttpError) setErrorMsg(err.message);
      else setErrorMsg("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          type="email"
          required
        />

        <Input
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="User@123"
          type="password"
          required
        />

        {errorMsg ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
            {errorMsg}
          </div>
        ) : null}

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner /> Please wait
            </span>
          ) : mode === "login" ? (
            "Login"
          ) : (
            "Sign Up"
          )}
        </Button>
      </form>

      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="text-slate-600">
          {mode === "login" ? "New here?" : "Already have an account?"}
        </span>
        <button
          className="font-medium text-slate-900 hover:underline"
          onClick={() => {
            setErrorMsg(null);
            setMode(mode === "login" ? "signup" : "login");
          }}
          type="button"
        >
          {mode === "login" ? "Create account" : "Login"}
        </button>
      </div>
    </Card>
  );
}
