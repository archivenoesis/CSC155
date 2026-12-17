import { LessonItem } from '../types/exam';
import { CH1_LESSONS } from './lessons/ch1Lessons';
import { CH2_LESSONS } from './lessons/ch2Lessons';
import { CH3_LESSONS } from './lessons/ch3Lessons';
import { CH4_LESSONS } from './lessons/ch4Lessons';
import { CH5_LESSONS } from './lessons/ch5Lessons';
import { CH6_LESSONS } from './lessons/ch6Lessons';
import { CH7_LESSONS } from './lessons/ch7Lessons';
import { ch8Lessons } from './lessons/ch8Lessons';
import { ch9Lessons } from './lessons/ch9Lessons';
import { ch10Lessons } from './lessons/ch10Lessons';
import { ch11Lessons } from './lessons/ch11Lessons';
import { ch12Lessons } from './lessons/ch12Lessons';

export const LESSONS_BANK: LessonItem[] = [
  ...CH1_LESSONS,
  ...CH2_LESSONS,
  ...CH3_LESSONS,
  ...CH4_LESSONS,
  ...CH5_LESSONS,
  ...CH6_LESSONS,
  ...CH7_LESSONS,
  ...ch8Lessons,
  ...ch9Lessons,
  ...ch10Lessons,
  ...ch11Lessons,
  ...ch12Lessons,
];
