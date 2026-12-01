import { Component } from '@angular/core';

type TechGroup = {
  title: string;
  icon: 'code' | 'server' | 'database';
  items: string[];
};

@Component({
  selector: 'app-tech-stack',
  templateUrl: './tech-stack.html',
})
export class TechStack {
  protected readonly groups: TechGroup[] = [
    { title: 'Frontend', icon: 'code', items: ['Angular', 'Flutter', 'React', 'TypeScript'] },
    { title: 'Backend', icon: 'server', items: ['NestJS', 'Django', 'Node.js', 'REST APIs'] },
    {
      title: 'Database & DevOps',
      icon: 'database',
      items: ['Docker', 'CI / CD', 'Redis', 'Microservices', 'RabbitMQ', 'PostgreSQL'],
    },
  ];
}
