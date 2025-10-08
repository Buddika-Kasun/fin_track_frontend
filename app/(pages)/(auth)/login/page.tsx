"use client";

import { LoginForm } from "@/components/login-form";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Card } from "@radix-ui/themes";
import { useNavigate } from "@/hooks/useNavigate";
const SignupPage = () => {
  
  const { navigate } = useNavigate();

  return (
     <main className="flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          {/* <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8"> */}
          <Card className="auth-card">
            <CardHeader className="text-center mb-2">
              <CardTitle className="text-2xl font-semibold mb-2 transition-all duration-500">
                Welcome back
              </CardTitle>
              <p className="form-label">
                Manage your income and expenses with ease.
              </p>
            </CardHeader>
            <CardContent>
              <LoginForm />
              <div className="mt-6 text-center">
                <p className="text-sm form-label">
                  Have&apos;t an account ?{' '}
                  <Button
                    type="button"
                    onClick={() => navigate('/signup')}
                    className="text-blue-600 hover:text-blue-700 underline font-medium cursor-pointer pl-2"
                  >
                    Sign up
                  </Button>
                </p>
              </div>
            </CardContent>  
          </Card>
          {/* </div> */}
        </div>
      </main>
  )
}

export default SignupPage;