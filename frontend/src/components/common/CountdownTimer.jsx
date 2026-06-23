import { useState, useEffect } from 'react';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-2 justify-center">
      <div className="text-center">
        <div className="bg-gray-900 text-white rounded-lg px-3 py-2 min-w-[60px]">
          <span className="text-2xl font-bold">{String(timeLeft.days).padStart(2, '0')}</span>
        </div>
        <p className="text-xs mt-1 text-gray-600">Days</p>
      </div>
      <div className="text-center">
        <div className="bg-gray-900 text-white rounded-lg px-3 py-2 min-w-[60px]">
          <span className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
        </div>
        <p className="text-xs mt-1 text-gray-600">Hours</p>
      </div>
      <div className="text-center">
        <div className="bg-gray-900 text-white rounded-lg px-3 py-2 min-w-[60px]">
          <span className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>
        </div>
        <p className="text-xs mt-1 text-gray-600">Mins</p>
      </div>
      <div className="text-center">
        <div className="bg-gray-900 text-white rounded-lg px-3 py-2 min-w-[60px]">
          <span className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
        </div>
        <p className="text-xs mt-1 text-gray-600">Secs</p>
      </div>
    </div>
  );
};

export default CountdownTimer;