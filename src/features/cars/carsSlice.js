// src/features/cars/carsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const carsSlice = createSlice({
  name: 'cars',
  initialState: {
    garage: [
      {
        id: 'car-1',
        brand: 'Hyundai',
        model: 'Creta SX',
        year: '2022',
        regNumber: 'GJ-01-KR-4812',
        fuel: 'Petrol',
        odometerKm: 34210,
        nextServiceDate: '2027-06-15',
        nextServiceKm: 44000,
        healthScore: 86,
      },
      {
        id: 'car-2',
        brand: 'Honda',
        model: 'City ZX',
        year: '2021',
        regNumber: 'GJ-01-MN-7721',
        fuel: 'Petrol',
        odometerKm: 41850,
        nextServiceDate: '2027-02-10',
        nextServiceKm: 45000,
        healthScore: 94,
      },
    ],
  },
  reducers: {
    addUserCar(state, action) {
      state.garage.push({
        id: `car-${Date.now()}`,
        healthScore: 90,
        nextServiceDate: '2027-06-01',
        nextServiceKm: Number(action.payload.odometerKm || 10000) + 10000,
        ...action.payload,
      });
    },
    removeUserCar(state, action) {
      state.garage = state.garage.filter((c) => c.id !== action.payload);
    },
  },
});

export const { addUserCar, removeUserCar } = carsSlice.actions;
export default carsSlice.reducer;
