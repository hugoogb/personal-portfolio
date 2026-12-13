export function StoryFinale() {
  return (
    <section
      id="explore"
      data-stop="overview"
      className="story-stop story-stop--finale"
      aria-labelledby="explore-title"
    >
      <div className="story-finale">
        <p id="explore-title" className="story-finale__title">
          That's the tour
        </p>
        <button type="button" className="story-btn story-btn--primary" data-explore-cta disabled>
          Explore the town
        </button>
        <p id="explore-why" className="story-note story-finale__why" hidden />
      </div>
    </section>
  );
}
