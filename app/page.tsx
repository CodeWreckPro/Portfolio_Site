import EntryModal from '@/components/EntryModal';
import HeaderBanner from '@/components/HeaderBanner';
import Hero from '@/components/Hero';
import UpcomingOriginals from '@/components/UpcomingOriginals';
import OriginalExperience from '@/components/OriginalExperience';
import CoreCapabilities from '@/components/CoreCapabilities';
import SelectedWork from '@/components/SelectedWork';
import Education from '@/components/Education';
import ContactCTA from '@/components/ContactCTA';

export default function Page() {
  return (
    <>
      <EntryModal />
      <HeaderBanner />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <section id="upcoming-originals">
          <UpcomingOriginals />
        </section>
        <section id="original-experience">
          <OriginalExperience />
        </section>
        <section id="core-capabilities">
          <CoreCapabilities />
        </section>
        <section id="selected-work">
          <SelectedWork />
        </section>
        <section id="education">
          <Education />
        </section>
        <section id="contact">
          <ContactCTA />
        </section>
      </main>
    </>
  );
}
