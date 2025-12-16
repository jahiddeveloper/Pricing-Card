import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const students = [
  {
    id: 1,
    name: "Rahim",
    physics: 68,
    chemistry: 72,
    mathematics: 85
  },
  {
    id: 2,
    name: "Karim",
    physics: 65,
    chemistry: 78,
    mathematics: 80
  },
  {
    id: 3,
    name: "Sabbir",
    physics: 88,
    chemistry: 52,
    mathematics: 40
  },
  {
    id: 4,
    name: "Hasan",
    physics: 55,
    chemistry: 70,
    mathematics: 98
  },
  {
    id: 5,
    name: "Nayeem",
    physics: 92,
    chemistry: 89,
    mathematics: 54
  },
  {
    id: 6,
    name: "Arif",
    physics: 80,
    chemistry: 65,
    mathematics: 53
  },
  {
    id: 7,
    name: "Fahim",
    physics: 48,
    chemistry: 72,
    mathematics: 80
  },
  {
    id: 8,
    name: "Imran",
    physics: 81,
    chemistry: 48,
    mathematics: 90
  },
  {
    id: 9,
    name: "Rafi",
    physics: 67,
    chemistry: 45,
    mathematics: 89
  },
  {
    id: 10,
    name: "Tanvir",
    physics: 90,
    chemistry: 68,
    mathematics: 92
  }
];


const ResultChart = () => {
    return (
        <div className='container mx-auto mt-25 mb-10'>
            <LineChart width={1500} height={500} data={students}>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                <Line dataKey={'mathematics'} stroke='red'></Line>
                <Line dataKey={'physics'} stroke='green'></Line>
                <Line dataKey={'chemistry'} stroke='white'></Line>
            </LineChart>
        </div>
    );
};

export default ResultChart;