"use client";

import OAuthButton from "@/app/components/auth/OAuthButton";
import FormCard from "@/app/components/auth/components/FormCard";
import TextInput from "@/app/components/auth/components/TextInput";
import SubmitButton from "@/app/components/auth/components/SubmitButton";
import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <FormCard title="Welcome">
      <div className="space-y-3">
        <OAuthButton provider="google" label="Continue with Google" />
        <OAuthButton provider="github" label="Continue with GitHub" />
      </div>

      <div className="my-5 text-center text-sm text-foreground/70">Or continue with email</div>

      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <TextInput placeholder="Email address" type="email" value={email} onChange={setEmail} leftAdornment="@" />
        <TextInput placeholder="Password" type="password" value={password} onChange={setPassword} leftAdornment="••" />
        <SubmitButton>Sign in</SubmitButton>
      </form>

      <div className="mt-5 text-center text-sm text-foreground/70">
        Don&apos;t have an account? <a className="text-primary hover:opacity-90" href="#">Sign up</a>
      </div>
    </FormCard>
  );
}


