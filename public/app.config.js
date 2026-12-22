export default {
  name: "Plain Spoken",
  tagline: "Turn stiff, AI-sounding writing into words that sound like a person wrote them. Free, private, no account — everything happens in your browser.",
  icon: "note",
  look: "paper",
  currency: "USD",
  storageKey: "plain-spoken-1",

  types: {
    note: {
      label: "Note",
      plural: "Notes",
      fields: {
        title: { type: "text", label: "Title", required: true, placeholder: "A note title" },
      },
      sample: [{ title: "My first rewrite" }],
    },
  },

  screens: [
    {
      name: "Humanizer",
      icon: "note",
      blocks: [
        { block: "humanizer", title: "The drafting desk" },
      ],
    },
  ],
};
