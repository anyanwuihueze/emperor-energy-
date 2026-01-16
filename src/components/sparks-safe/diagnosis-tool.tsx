"use client";

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { diagnoseIssue, type IssueDiagnosisOutput } from '@/ai/flows/ai-powered-issue-diagnosis';
import { Lightbulb, Loader2, AlertTriangle, Wand2, Wrench } from 'lucide-react';

export default function DiagnosisTool() {
  const [issueDescription, setIssueDescription] = useState('');
  const [diagnosis, setDiagnosis] = useState<IssueDiagnosisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueDescription.trim()) return;

    setIsLoading(true);
    setError(null);
    setDiagnosis(null);

    try {
      const result = await diagnoseIssue({ issueDescription });
      setDiagnosis(result);
    } catch (err) {
      console.error(err);
      setError('An error occurred while diagnosing the issue. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="diagnose" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">AI-Powered Diagnosis</h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Describe your AC or electrical problem, and our AI will provide a preliminary diagnosis and suggest services.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card>
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                  <Lightbulb className="text-accent" />
                  Describe Your Issue
                </CardTitle>
                <CardDescription>
                  The more detail you provide, the more accurate the diagnosis will be.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="e.g., 'My AC is running but not cooling the room, and I hear a buzzing sound.'"
                  rows={5}
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  disabled={isLoading}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading || !issueDescription.trim()} className="bg-accent text-accent-foreground hover:bg-accent/90">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Diagnosing...
                    </>
                  ) : (
                    'Get Diagnosis'
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>

          {error && (
            <Card className="mt-6 border-destructive bg-destructive/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <AlertTriangle />
                  Error
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>{error}</p>
              </CardContent>
            </Card>
          )}

          {diagnosis && (
            <Card className="mt-6 animate-in fade-in-50 duration-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                  <Wand2 className="text-primary" />
                  AI Diagnosis Result
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">Preliminary Diagnosis</h3>
                  <p className="text-muted-foreground">{diagnosis.diagnosis}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Wrench className="h-5 w-5"/>
                    Suggested Services
                  </h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2">
                    {diagnosis.suggestedServices.map((service, index) => (
                      <li key={index}>{service}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
