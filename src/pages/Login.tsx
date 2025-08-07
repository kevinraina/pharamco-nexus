
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth.tsx";
import { useState } from "react";
import heroImage from "@/assets/pharmacy-hero.jpg";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // Kept for UI, but not used in logic
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const user = await login(email);
      // Navigate based on the user's role
      switch (user.role) {
        case 'pharmacist':
          navigate("/");
          break;
        case 'customer':
          navigate("/customer-dashboard");
          break;
        case 'admin':
          navigate("/admin-dashboard");
          break;
        default:
          navigate("/"); // Default fallback
      }
    } catch (error) {
      alert("Login failed. Please use one of the registered test emails: pharmacist@test.com, customer@test.com, or admin@test.com");
    }
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[400px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">PharmacoNexus</h1>
            <p className="text-balance text-muted-foreground">
              Industrial Pharmacy Management System
            </p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="pharmacist@test.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
            </div>
          </form>
          <Card className="p-4 text-sm text-muted-foreground">
            <CardContent className="p-0">
              <div>
                <b>For Project Demonstration:</b>
                <ul className="list-disc pl-5 mt-2">
                  <li><b className="text-foreground">pharmacist@test.com</b></li>
                  <li><b className="text-foreground">customer@test.com</b></li>
                  <li><b className="text-foreground">admin@test.com</b></li>
                </ul>
                Any password will work.
              </div>
            </CardContent>
          </Card>
          <div className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block">
        <img
          src={heroImage}
          alt="Image"
          className="h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}

export default LoginForm;
