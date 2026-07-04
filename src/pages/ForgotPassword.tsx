import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardFooter } from '../components/ui/Card';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

export function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 bg-primary-600 text-white rounded-xl flex items-center justify-center font-bold text-3xl shadow-lg shadow-primary-200">
            U
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-slate-900 tracking-tight">
            Reset Password
          </h2>
          <p className="mt-2 text-sm text-slate-600 font-medium">
            We'll send you a link to reset your password.
          </p>
        </div>
        
        <Card className="border border-slate-100 shadow-xl shadow-slate-200/50 rounded-2xl">
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <CardContent className="pt-8 space-y-6 px-8">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Email Address</label>
                  <Input 
                    type="email" 
                    required 
                    placeholder="name@company.com" 
                    icon={<Mail className="h-4 w-4" />} 
                    className="bg-slate-50/50 h-11"
                  />
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-5 px-8 pb-8 pt-4">
                <Button type="submit" className="w-full text-base py-3 h-auto shadow-md shadow-primary-600/20 font-semibold" disabled={loading}>
                  {loading ? 'Sending link...' : 'Send reset link'}
                </Button>
                <Link to="/login" className="flex items-center justify-center text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back to login
                </Link>
              </CardFooter>
            </form>
          ) : (
            <div className="py-10 text-center px-8">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-5 ring-8 ring-green-50">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Check your inbox</h3>
              <p className="text-sm text-slate-600 mb-8 font-medium">
                We've sent a password reset link to your email address.
              </p>
              <Link to="/login">
                <Button variant="outline" className="w-full py-2.5 font-semibold">
                  Return to login
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
