'use server';

import { generateInitialTopics } from '@/ai/flows/generate-initial-topics';
import { summarizeHealthInformation } from '@/ai/flows/summarize-health-information';

export async function getAiResponse(query: string): Promise<string> {
  if (!query) {
    return "Please enter a valid query.";
  }
  try {
    const { summary } = await summarizeHealthInformation({
      medicalText: query,
    });
    return summary;
  } catch (error) {
    console.error(error);
    return "I'm sorry, but I encountered an error while processing your request. Please try again later.";
  }
}

export async function getInitialTopicsAction(): Promise<string[]> {
  try {
    const { topics } = await generateInitialTopics();
    return topics;
  } catch (error) {
    console.error('Error fetching initial topics:', error);
    // Return a default set of topics if the AI fails
    return [
        "What are the symptoms of the flu?",
        "How can I prevent seasonal allergies?",
        "Tell me about a healthy diet.",
        "What is diabetes?",
    ];
  }
}
