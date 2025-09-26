import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Heart, Shield, Users } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login process
    setTimeout(() => {
      toast({
        title: "Welcome back!",
        description: "We're here to support your wellbeing journey.",
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-soft relative overflow-hidden">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-soft-pulse" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-accent/10 rounded-full animate-gentle-bounce" />
        <div className="absolute bottom-32 left-20 w-12 h-12 bg-primary-soft/20 rounded-full animate-soft-pulse" />
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-accent/5 rounded-full animate-gentle-bounce" />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Welcome Content */}
          <div className="space-y-8 text-center lg:text-left animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm">
                <Shield className="w-4 h-4" />
                Secure & Confidential
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent leading-tight">
                Your Mental Health
                <br />
                <span className="text-foreground">Matters Most</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0">
                Access compassionate, professional mental health support designed specifically for students in higher education.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid sm:grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              <div className="flex flex-col items-center gap-2 p-4 bg-card/50 rounded-xl shadow-therapeutic backdrop-blur-sm">
                <Heart className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">24/7 Support</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-card/50 rounded-xl shadow-therapeutic backdrop-blur-sm">
                <Users className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">Peer Community</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-card/50 rounded-xl shadow-therapeutic backdrop-blur-sm">
                <Shield className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">Privacy First</span>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="flex justify-center animate-fade-in-up">
            <Card className="w-full max-w-md shadow-therapeutic bg-card/80 backdrop-blur-sm border-border/50">
              <CardHeader className="text-center space-y-2">
                <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Sign in to continue your wellbeing journey
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@university.edu"
                      className="focus-therapeutic"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium">
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="focus-therapeutic pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-primary hover:opacity-90 shadow-soft transition-all duration-300"
                    disabled={isLoading}
                  >
                    {isLoading ? "Signing In..." : "Sign In"}
                  </Button>
                </form>
                
                <div className="text-center">
                  <Button 
                    variant="link" 
                    className="text-sm text-primary hover:text-primary-glow transition-colors"
                  >
                    Forgot your password?
                  </Button>
                </div>
                
                <Separator className="my-6" />
                
                <div className="space-y-4 text-center">
                  <p className="text-sm text-muted-foreground">
                    New to our platform?
                  </p>
                  <Button 
                    variant="outline" 
                    className="w-full hover-lift border-primary/20 hover:border-primary/40 hover:bg-primary/5"
                  >
                    Create Your Account
                  </Button>
                </div>
                
                <div className="text-center pt-4">
                  <p className="text-xs text-muted-foreground">
                    By signing in, you agree to our commitment to your privacy and wellbeing.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;