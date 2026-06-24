import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
})

const originalFetch = client.fetch.bind(client);
client.fetch = async (query: any, params?: any, options?: any) => {
  if (projectId === 'your-project-id') {
    console.warn('Sanity Project ID not set. Returning empty data for build.');
    // Simple heuristic to return null for single item queries, array for lists
    return query.includes('[0]') ? null : [];
  }
  try {
    return await originalFetch(query, params, options);
  } catch (error) {
    console.error('Sanity fetch error:', error);
    return query.includes('[0]') ? null : [];
  }
}
