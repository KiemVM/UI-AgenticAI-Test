import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Hero } from '../../components/hero/hero';
import { FeatureSection, FeatureSectionData } from '../../components/feature-section/feature-section';

@Component({
  selector: 'app-home',
  imports: [CommonModule, Hero, FeatureSection],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  featureSections: FeatureSectionData[] = [
    {
      number: '01',
      label: 'Get Started',
      title: 'What level of hiker are you?',
      description:
        'Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan and prepare for your next hiking adventure. Whether you\'re an experienced hiker looking for a challenge or a beginner looking for a leisurely stroll, this guide will help you.',
      imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=700&q=80&auto=format&fit=crop',
      imageAlt: 'Hiker standing on a mountain trail',
      imagePosition: 'right',
    },
    {
      number: '02',
      label: 'Hiking Essentials',
      title: 'Picking the right Hiking Gear!',
      description:
        'The right gear can make or break a hiking trip. It\'s important to have the proper equipment to keep you safe and comfortable while on the trail. Your hiking gear checklist will vary based on the type of trail and the weather conditions you\'ll encounter.',
      imageUrl: 'https://images.unsplash.com/photo-1527856263669-12c3a0af2aa6?w=700&q=80&auto=format&fit=crop',
      imageAlt: 'Hiker with backpack overlooking mountains',
      imagePosition: 'left',
    },
    {
      number: '03',
      label: 'Where You Are In The Sky',
      title: 'Understand Your Map & Timing',
      description:
        'To safely complete a hike, you\'ll need to start planning it. The most important aspect of trip planning is timing. Being able to navigate and use a map while hiking is a fundamental skill that will help you stay safe and find your way.',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80&auto=format&fit=crop',
      imageAlt: 'Hand holding compass with mountain background',
      imagePosition: 'right',
    },
  ];
}
