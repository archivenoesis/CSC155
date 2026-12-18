import React from 'react';
import { getAnimatedVectorDiagram } from './AnimatedVectorFlows';
import { getPart1Diagram } from './DiagramsPart1';
import { getPart2Diagram } from './DiagramsPart2';
import { getPart3Diagram } from './DiagramsPart3';
import { getPart4Diagram } from './DiagramsPart4';

interface LessonSectionDiagramProps {
  lessonId: string;
  sectionIndex: number;
}

export const LessonSectionDiagram: React.FC<LessonSectionDiagramProps> = ({
  lessonId,
  sectionIndex,
}) => {
  return (
    getAnimatedVectorDiagram(lessonId, sectionIndex) ||
    getPart1Diagram(lessonId, sectionIndex) ||
    getPart2Diagram(lessonId, sectionIndex) ||
    getPart3Diagram(lessonId, sectionIndex) ||
    getPart4Diagram(lessonId, sectionIndex) ||
    null
  );
};
