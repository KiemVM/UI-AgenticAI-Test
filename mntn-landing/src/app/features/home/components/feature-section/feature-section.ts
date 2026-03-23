import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface FeatureSectionData {
  number: string;          // '01', '02', '03'
  label: string;           // 'GET STARTED'
  title: string;           // 'What level of hiker are you?'
  description: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition: 'left' | 'right';
}

@Component({
  selector: 'app-feature-section',
  imports: [CommonModule],
  templateUrl: './feature-section.html',
  styleUrl: './feature-section.scss',
})
export class FeatureSection {
  @Input({ required: true }) data!: FeatureSectionData;
}
