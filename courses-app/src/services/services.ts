import { Course, Authors } from '@/models';

const API_URL = 'http://localhost:4000';

type ApiResponse<T> = {
  successful: boolean;
  result: T;
};

export const getAuthors = async (): Promise<Authors[]> => {
  try {
    const response = await fetch(`${API_URL}/authors/all`);
    if (!response.ok) {
      throw new Error(`Failed to fetch authors: ${response.status}`);
    }
    
    const data: ApiResponse<Authors[]> = await response.json();
    
    return data.result || [];
  } catch (error) {
    console.error('getAuthorsService error:', error);
    return [];
  }
};

export const getCourses = async (): Promise<Course[]> => {
  try {
    const response = await fetch(`${API_URL}/courses/all`);
    if (!response.ok) {
      throw new Error(`Failed to fetch courses: ${response.status}`);
    }
    
    const data: ApiResponse<Course[]> = await response.json();
    
    return data.result || [];
  } catch (error) {
    console.error('getCoursesService error:', error);
    return [];
  }
};