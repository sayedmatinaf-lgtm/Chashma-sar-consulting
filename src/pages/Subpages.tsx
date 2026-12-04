import { PageRoute, SiteContent } from '../data/content';
import { BulletinsPage } from './BulletinsPage';
import { ContactPage } from './ContactPage';
import { DigitalSolutionsPage } from './DigitalSolutionsPage';
import { ProposalRequest } from './HomePage';
import { PlatformPage } from './PlatformPage';
import { ProjectsPage } from './ProjectsPage';
import { ServicesPage } from './ServicesPage';
import { TeamPage } from './TeamPage';
import { TrainingPage } from './TrainingPage';

interface SubpageProps {
  route: Exclude<PageRoute, 'home'>;
  content: SiteContent;
  onRequestContact: (topic: string) => void;
  proposalRequest?: ProposalRequest | null;
}

export function SubpageView({
  route,
  content,
  onRequestContact,
  proposalRequest = null,
}: SubpageProps) {
  if (route === 'contact') {
    return (
      <ContactPage
        content={content}
        proposalRequest={proposalRequest}
      />
    );
  }

  if (route === 'team') {
    return <TeamPage content={content} />;
  }

  if (route === 'projects') {
    return <ProjectsPage />;
  }

  if (route === 'services') {
    return (
      <ServicesPage
        content={content}
        onRequestContact={onRequestContact}
      />
    );
  }

  if (route === 'platform') {
    return (
      <PlatformPage
        content={content}
        onRequestContact={onRequestContact}
      />
    );
  }

  if (route === 'training') {
    return (
      <TrainingPage
        content={content}
        onRequestContact={onRequestContact}
      />
    );
  }

  if (route === 'bulletins') {
    return (
      <BulletinsPage
        content={content}
        onRequestContact={onRequestContact}
      />
    );
  }

  return (
    <DigitalSolutionsPage
      content={content}
      onRequestContact={onRequestContact}
    />
  );
}
