import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Course } from "@/models";

const coursesInitialState = [] satisfies Course[] as Course[]; // або const initialState: Course[] = [];

const coursesSlice = createSlice({
  name: 'courses',
  initialState: coursesInitialState,
  reducers: {
    setCourses(_, action) {
      return action.payload;
    },
    addCourse(state, action) {
      state.push(action.payload);
    },
    deleteCourse(state, action) {
      return state.filter(course => course.id !== action.payload);
    },
    updateCourse: (state, action: PayloadAction<Partial<Course> & { id: string }>) => {
      const courseIndex = state.findIndex(course => course.id === action.payload.id);

      if (courseIndex !== -1) {
        state[courseIndex] = {
          ...state[courseIndex],
          ...action.payload,
        };
      }
    },
  }
});

export const { setCourses, addCourse, deleteCourse, updateCourse } = coursesSlice.actions;
export default coursesSlice.reducer;