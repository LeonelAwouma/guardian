'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { UploadCloud, FileCheck2, AlertCircle, HelpCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from './ui/label';
import { cn } from '@/lib/utils';
import { Textarea } from './ui/textarea';

type ChecklistItem = {
  id: string;
  label: string;
  points: number;
};

type ThreatAnalysisToolProps = {
  title: string;
  description: string;
  checklistItems: ChecklistItem[];
  allowUpload?: boolean;
  uploadDescription?: string;
  allowTextAnalysis?: boolean;
  textAnalysisDescription?: string;
  maxUploadSize?: number; // in MB
};

export function ThreatAnalysisTool({
  title,
  description,
  checklistItems,
  allowUpload = false,
  uploadDescription = 'Upload a file for analysis',
  allowTextAnalysis = false,
  textAnalysisDescription = 'Paste content for analysis',
  maxUploadSize,
}: ThreatAnalysisToolProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [analysisResult, setAnalysisResult] = useState<{ score: number; advice: string; level: 'low' | 'medium' | 'high' } | null>(null);

  const scorePercentage = useMemo(() => {
    let score = 0;
    checkedItems.forEach(id => {
      const item = checklistItems.find(i => i.id === id);
      if (item) score += item.points;
    });

    const maxPositive = checklistItems.filter(i => i.points > 0).reduce((sum, i) => sum + i.points, 0) || 1;
    const maxNegative = checklistItems.filter(i => i.points < 0).reduce((sum, i) => sum + i.points, 0) || -1;
    
    let percentage;
    if (score >= 0) {
      percentage = 50 + 50 * (score / maxPositive);
    } else {
      percentage = 50 - 50 * (score / maxNegative);
    }
    return Math.max(0, Math.min(100, percentage));
  }, [checkedItems, checklistItems]);

  const handleCheckboxChange = (id: string, isChecked: boolean) => {
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      if (isChecked) newSet.add(id);
      else newSet.delete(id);
      return newSet;
    });
    setAnalysisResult(null);
  };

  const handleAnalyze = () => {
    let level: 'low' | 'medium' | 'high';
    let advice: string;

    if (scorePercentage > 75) {
      level = 'low';
      advice = "This source appears to be legitimate. Continue to be cautious, but no immediate red flags were detected based on your checklist.";
    } else if (scorePercentage > 40) {
      level = 'medium';
      advice = "There are some suspicious signs. Proceed with caution. Double-check the source and consider seeking a second opinion.";
    } else {
      level = 'high';
      advice = "High risk detected. It is strongly advised to not trust this source. Block the source, report it if possible, and do not share any personal information.";
    }
    setAnalysisResult({ score: scorePercentage, advice, level });
  };

  const progressClassName = cn(
    'h-4',
    analysisResult
      ? {
          '[&>div]:bg-chart-2': analysisResult.level === 'low',
          '[&>div]:bg-chart-4': analysisResult.level === 'medium',
          '[&>div]:bg-destructive': analysisResult.level === 'high',
        }
      : '[&>div]:bg-primary'
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {allowUpload && (
          <div className="space-y-2">
            <Label>{uploadDescription}</Label>
            <div className="flex h-32 w-full items-center justify-center">
              <label htmlFor="dropzone-file" className="flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted hover:bg-muted/80">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="mb-4 h-8 w-8 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-muted-foreground">Video, Image, or Audio File {maxUploadSize && `(Max ${maxUploadSize}MB)`}</p>
                </div>
                <input id="dropzone-file" type="file" className="hidden" />
              </label>
            </div>
          </div>
        )}

        {allowTextAnalysis && (
            <div className="space-y-2">
                <Label>{textAnalysisDescription}</Label>
                <Textarea placeholder="Paste the suspicious text here..." rows={5} />
            </div>
        )}

        <div className="space-y-4">
          <Label>Interactive Checklist</Label>
          <div className="space-y-2 rounded-md border p-4">
            {checklistItems.map(item => (
              <div key={item.id} className="flex items-center space-x-2">
                <Checkbox id={item.id} onCheckedChange={(checked) => handleCheckboxChange(item.id, !!checked)} />
                <label htmlFor={item.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {item.label}
                </label>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center">
            <Button onClick={handleAnalyze}>Analyze</Button>
        </div>

        {analysisResult && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Credibility Score</Label>
              <Progress value={scorePercentage} className={progressClassName} />
              <p className="text-center text-sm text-muted-foreground">{Math.round(scorePercentage)}% Credibility</p>
            </div>
            <Alert variant={analysisResult.level === 'high' ? 'destructive' : 'default'}>
              {analysisResult.level === 'low' && <FileCheck2 className="h-4 w-4" />}
              {analysisResult.level === 'medium' && <HelpCircle className="h-4 w-4" />}
              {analysisResult.level === 'high' && <AlertCircle className="h-4 w-4" />}
              <AlertTitle>
                {analysisResult.level === 'low' && 'Low Risk'}
                {analysisResult.level === 'medium' && 'Medium Risk'}
                {analysisResult.level === 'high' && 'High Risk'}
              </AlertTitle>
              <AlertDescription>{analysisResult.advice}</AlertDescription>
            </Alert>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
