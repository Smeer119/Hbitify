import { useNavigate } from 'react-router-dom';
import { setOnboarded } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import mascotImage from '@/assets/mascot.png';

const Onboarding = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    setOnboarded(true);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pt-16">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground text-center leading-tight mb-8">
          Build healthy
          <br />
          habits with us
        </h1>

        {/* Mascot Image */}
        <div className="relative w-64 h-80 md:w-80 md:h-96">
          <img
            src={mascotImage}
            alt="Friendly mascot"
            className="w-full h-full object-contain drop-shadow-2xl rounded-3xl"
            style={{ backgroundColor: 'transparent', mixBlendMode: 'multiply' }}
          />
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-6 pb-12 space-y-4">
        <Button
          onClick={handleGetStarted}
          className="w-full h-14 rounded-2xl text-lg font-bold bg-white text-primary hover:bg-white/90 shadow-soft"
        >
          Get started
        </Button>

        <button
          onClick={handleGetStarted}
          className="w-full text-center text-primary-foreground/80 underline underline-offset-4 font-medium"
        >
          I have an account
        </button>

        <p className="text-center text-primary-foreground/60 text-sm mt-4">
          By starting or signing in, you agree to our{' '}
          <span className="underline">Terms of use</span>
        </p>
      </div>
    </div>
  );
};

export default Onboarding;
