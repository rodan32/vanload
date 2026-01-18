import React, { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, RotateCcw, ChevronRight, ChevronLeft, Users, Timer, TrendingUp } from "lucide-react";
import { VehicleVisualizer } from '@/components/VehicleVisualizer';
import { transit350Wagon2016 } from '@/lib/vehicles';
import { generatePassengers, optimizeBoarding } from '@/lib/optimizer';

export default function Home() {
  const [passengerCount, setPassengerCount] = useState(12);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Generate data based on inputs
  const { passengers, steps, efficiencyScore } = useMemo(() => {
    const rawPassengers = generatePassengers(passengerCount);
    return optimizeBoarding(rawPassengers, transit350Wagon2016);
  }, [passengerCount]);

  // Playback logic
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentStep < steps.length) {
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= steps.length) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000); // 1 second per step
    } else if (currentStep >= steps.length) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, steps.length]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const currentAction = steps[currentStep - 1]?.description || "Ready to start boarding";

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="border-b-4 border-black bg-white p-6">
        <div className="container flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tighter uppercase">Transit Boarding Optimizer</h1>
            <p className="text-sm font-mono text-muted-foreground mt-1">Prototype v0.1 // Ford Transit 350 Wagon</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 px-4 py-2 border-2 border-black bg-secondary text-white font-mono text-sm font-bold">
              <TrendingUp className="w-4 h-4" />
              EFFICIENCY: {efficiencyScore}%
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Controls & Stats */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Configuration Card */}
          <Card className="swiss-card shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader className="pb-4 border-b-2 border-black mb-4">
              <CardTitle className="uppercase tracking-widest text-lg">Configuration</CardTitle>
              <CardDescription>Setup passenger load</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="swiss-label">Passenger Count</label>
                  <span className="font-mono font-bold text-xl">{passengerCount}</span>
                </div>
                <Slider 
                  value={[passengerCount]} 
                  min={1} 
                  max={12} 
                  step={1} 
                  onValueChange={(vals) => {
                    setPassengerCount(vals[0]);
                    handleReset();
                  }}
                  className="py-4"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted border-2 border-black/10">
                  <Users className="w-5 h-5 mb-2 text-primary" />
                  <div className="text-xs uppercase font-bold text-muted-foreground">Capacity</div>
                  <div className="text-xl font-mono font-bold">12 / 12</div>
                </div>
                <div className="p-4 bg-muted border-2 border-black/10">
                  <Timer className="w-5 h-5 mb-2 text-primary" />
                  <div className="text-xs uppercase font-bold text-muted-foreground">Est. Time</div>
                  <div className="text-xl font-mono font-bold">{(steps.length * 5 / 60).toFixed(1)} min</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Playback Controls */}
          <Card className="swiss-card shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader className="pb-4 border-b-2 border-black mb-4">
              <CardTitle className="uppercase tracking-widest text-lg">Simulation Control</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center gap-4">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="w-12 h-12 border-2 border-black hover:bg-black hover:text-white transition-colors"
                  onClick={handleReset}
                >
                  <RotateCcw className="w-5 h-5" />
                </Button>
                
                <Button 
                  variant="default" 
                  size="icon" 
                  className="w-16 h-12 border-2 border-black bg-primary text-white hover:bg-primary/90 transition-colors"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                </Button>

                <div className="flex gap-1">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="w-12 h-12 border-2 border-black"
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="w-12 h-12 border-2 border-black"
                    onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
                    disabled={currentStep === steps.length}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span>Progress</span>
                  <span>{Math.round((currentStep / steps.length) * 100)}%</span>
                </div>
                <div className="h-4 w-full bg-muted border-2 border-black relative overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full bg-primary transition-all duration-300 ease-linear"
                    style={{ width: `${(currentStep / steps.length) * 100}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Current Step Info */}
          <div className="p-6 bg-black text-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(100,100,100,0.5)]">
            <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Current Action</div>
            <div className="font-mono text-lg leading-tight">
              {currentStep === 0 ? "Waiting to start..." : 
               currentStep > steps.length ? "Boarding Complete" : 
               currentAction}
            </div>
          </div>

        </div>

        {/* Right Column: Visualization */}
        <div className="lg:col-span-8">
          <Card className="swiss-card h-full flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader className="pb-4 border-b-2 border-black mb-8">
              <CardTitle className="uppercase tracking-widest text-lg">Vehicle Visualization</CardTitle>
              <CardDescription>
                Top-down view • {transit350Wagon2016.year} {transit350Wagon2016.make} {transit350Wagon2016.model}
                <span className="ml-2 px-1.5 py-0.5 bg-black text-white text-[10px] font-bold uppercase">
                  {transit350Wagon2016.roofHeight} Roof
                </span>
                <span className="ml-2 px-1.5 py-0.5 bg-black text-white text-[10px] font-bold uppercase">
                  {transit350Wagon2016.bodyStyle}
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center bg-white p-0">
              <VehicleVisualizer 
                vehicle={transit350Wagon2016} 
                passengers={passengers} 
                currentStep={currentStep} 
              />
            </CardContent>
          </Card>
        </div>

      </main>
    </div>
  );
}
