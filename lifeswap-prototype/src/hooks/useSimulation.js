import { useState, useCallback } from 'react';
import { generateEmotionTimeline, calculateSuccessProbability, generateMultiDimensionalFeedback } from '../lib/simulationEngine';

export function useSimulation(scenario) {
  const [currentStep, setCurrentStep] = useState(0);
  const [decisions, setDecisions] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showChoice, setShowChoice] = useState(false);
  const [progress, setProgress] = useState(0);
  const [branchHistory, setBranchHistory] = useState([]);

  const narrative = scenario?.narrative || [];

  const makeChoice = useCallback((choice) => {
    const newDecisions = [...decisions, choice];
    setDecisions(newDecisions);
    setBranchHistory(prev => [...prev, { step: currentStep, choice, decisions: [...decisions] }]);
    setShowChoice(false);

    if (currentStep < narrative.length - 1) {
      setCurrentStep(prev => prev + 1);
      setProgress(((currentStep + 1) / (narrative.length - 1)) * 100);
    } else {
      setIsPlaying(false);
      setProgress(100);
    }
  }, [currentStep, decisions, narrative.length]);

  const startSimulation = useCallback(() => {
    setIsPlaying(true);
    setCurrentStep(0);
    setDecisions([]);
    setProgress(0);
    setBranchHistory([]);
  }, []);

  const showChoices = useCallback(() => {
    setShowChoice(true);
  }, []);

  const rewindTo = useCallback((historyIndex) => {
    const branch = branchHistory[historyIndex];
    if (branch) {
      setCurrentStep(branch.step);
      setDecisions(branch.decisions);
      setProgress((branch.step / (narrative.length - 1)) * 100);
      setBranchHistory(prev => prev.slice(0, historyIndex));
      setShowChoice(false);
    }
  }, [branchHistory, narrative.length]);

  const getFeedback = useCallback(() => {
    if (!scenario) return null;
    return generateMultiDimensionalFeedback(scenario, decisions);
  }, [scenario, decisions]);

  const getEmotionData = useCallback(() => {
    if (!scenario) return null;
    return generateEmotionTimeline(scenario, decisions);
  }, [scenario, decisions]);

  const getSuccessProbability = useCallback(() => {
    if (!scenario) return 50;
    return calculateSuccessProbability(scenario, decisions);
  }, [scenario, decisions]);

  return {
    currentStep,
    currentScene: narrative[currentStep] || null,
    decisions,
    isPlaying,
    showChoice,
    progress,
    branchHistory,
    isComplete: currentStep >= narrative.length - 1 && narrative.length > 0,
    makeChoice,
    startSimulation,
    showChoices,
    rewindTo,
    getFeedback,
    getEmotionData,
    getSuccessProbability,
    totalSteps: narrative.length
  };
}
