type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

const sendHttpRequest = async <T>(url: string, method: HttpMethod, data?: Record<string, any>): Promise<T> => {
  const config: RequestInit = {
    method: method,
    headers: { 'Content-Type': 'application/json', },
  }

  if (data && method === 'POST' || method === 'PUT' || method === 'PATCH') {
    config.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      const errorDetails = await response.json().catch(() => ({ message: 'No error body' }));
      throw { status: response.status, details: errorDetails };
    }

    const result = await response.json();
    console.log('Server answer: ', result);
    return result;
  }

  catch (error) {
    console.error('An error occurred during request:', error);
    throw error;
  };
}

export { sendHttpRequest };