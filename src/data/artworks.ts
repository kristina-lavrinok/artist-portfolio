export interface Artwork {
  id: number;
  title: string;
  description: string;
  imageUrls: string[];
  year: string;
  medium: string;
  status: "available" | "sold";
}

export const artworks: Artwork[] = [
  {
    id: 14,
    title: "Watering the Summer Garden",
    description: "",
    imageUrls: [
      "/artworks/watering_the_summer_garden/Watering the Summer Garden.jpg",
      "/artworks/watering_the_summer_garden/Watering the Summer Garden closeup 1.jpg",
      "/artworks/watering_the_summer_garden/Watering the Summer Garden closeup 2.jpg",
      "/artworks/watering_the_summer_garden/Watering the Summer Garden closeup 3.jpg",
      "/artworks/watering_the_summer_garden/Watering the Summer Garden closeup 4.jpg",
      "/artworks/watering_the_summer_garden/Watering the Summer Garden closeup 5.jpg",
    ],
    year: "2026",
    medium: "Oil on canvas 24 x 24 in",
    status: "available"
  },
  {
    id: 12,
    title: "Dreams",
    description: "",
    imageUrls: [
      "/artworks/dreams/Dreams.jpg"
    ],
    year: "2026",
    medium: "Oil on canvas 41 x 36 in",
    status: "available"
  },
  {
    id: 13,
    title: "Night, Dreaming Dreams",
    description: "",
    imageUrls: [
      "/artworks/night_dreaming_dreams/Night Dreaming Dreams.jpg"
    ],
    year: "2026",
    medium: "Oil on canvas 40 x 26 in",
    status: "available"
  },
  {
    id: 1,
    title: "Grasshopper",
    description: "",
    imageUrls: [
      "/artworks/grasshopper /Grasshopper wall.jpg",
      "/artworks/grasshopper /Grasshopper wall close up .jpg",
      "/artworks/grasshopper /Grasshopper wall close up 2.jpg",
      "/artworks/grasshopper /Grasshopper wall close up 3.jpg",
      "/artworks/grasshopper /Grasshopper .jpg",
    ],
    year: "2026",
    medium: "Oil on canvas 30 x 40 in",
    status: "available"
  },
  {
    id: 2,
    title: "Sunset",
    description: "",
    imageUrls: [
      "/artworks/sunset/Sunset wall.jpg",
      "/artworks/sunset/Sunset close up .jpg",
      "/artworks/sunset/Sunset close up 2.jpg",
      "/artworks/sunset/Sunset.jpg",
    ],
    year: "2025",
    medium: "Oil on canvas 48 x 36 in",
    status: "available"
  },
  {
    id: 3,
    title: "Roots of the Unborn",
    description: "",
    imageUrls: [
      "/artworks/roots_of_the_unborn/Roots of the Unborn 2.jpg",
      "/artworks/roots_of_the_unborn/Roots of the Unborn .jpg",
    ],
    year: "2025",
    medium: "Etching, Edition 1/5 Paper size: 5 1/2 x 7 in",
    status: "available"
  },
  {
    id: 4,
    title: "Pegasus Before the Wings",
    description: "",
    imageUrls: [
      "/artworks/pegasus/Pegasus before the wings.jpg",
      "/artworks/pegasus/Pegasus closeup 1.jpg",
      "/artworks/pegasus/Pegasus closeup 2.jpg",
      "/artworks/pegasus/Pegasus closeup 3.jpg",
    ],
    year: "2025",
    medium: "Oil on Canvas 21 1/2 x 21 1/2 in",
    status: "available"
  },
  {
    id: 5,
    title: "Sparrow",
    description: "",
    imageUrls: [
      "/artworks/sparrow/Sparrow.jpg",
      "/artworks/sparrow/Sparrow closeup 1.jpg",
      "/artworks/sparrow/Sparrow closeup 2.jpg",
    ],
    year: "2025",
    medium: "Oil on Canvas 24 x 20 in",
    status: "available"
  },
  {
    id: 6,
    title: "Heritage",
    description: "",
    imageUrls: [
      "/artworks/heritage/Heritage.jpg",
      "/artworks/heritage/Heritage closeup 1.jpg",
      "/artworks/heritage/Heritage closeup 2.jpg",
      "/artworks/heritage/Heritage closeup 3.jpg",
    ],
    year: "2025",
    medium: "Oil on Canvas 16 x 16 in",
    status: "sold"
  },
  {
    id: 7,
    title: "Awakening",
    description: "",
    imageUrls: [
      "/artworks/hand/Hand.jpg",
    ],
    year: "2025",
    medium: "Oil on Canvas 18 x 15 in",
    status: "available"
  },
  {
    id: 8,
    title: "Path",
    description: "",
    imageUrls: [
      "/artworks/path/Path.jpg",
      "/artworks/path/Path 3.jpg",
      "/artworks/path/Path 4.jpg",
    ],
    year: "2025",
    medium: "Etching 8 1/2 x 6 1/2 in",
    status: "sold"
  },
  {
    id: 9,
    title: "Free Run",
    description: "",
    imageUrls: [
      "/artworks/running_horse/Running horse.jpg",
      "/artworks/running_horse/Running horse closeup 1.jpg",
      "/artworks/running_horse/Running horse closeup 2.jpg",
      "/artworks/running_horse/Running horse closeup 3.jpg",
    ],
    year: "2025",
    medium: "Oil on Canvas 24 x 24 in",
    status: "available"
  },
  {
    id: 10,
    title: "Running Rabbit",
    description: "",
    imageUrls: [
      "/artworks/running_rabbit/Running Rabbit.jpg",
      "/artworks/running_rabbit/Running rabbit Large.jpg",
    ],
    year: "2025",
    medium: "Oil on Canvas 15 x 18 in",
    status: "sold"
  },
  {
    id: 11,
    title: "Where the Body Becomes Unbound",
    description: "",
    imageUrls: [
      "/artworks/watercolor/Watercolor.jpg",
      "/artworks/watercolor/Watercolor 1.jpg",
      "/artworks/watercolor/Watercolor 2.jpg",
      "/artworks/watercolor/Watercolor 3.jpg",
      "/artworks/watercolor/Watercolor 4.jpg",
      "/artworks/watercolor/Watercolor 5.jpg",
    ],
    year: "2026",
    medium: "Watercolor on paper 15 x 11 in",
    status: "available"
  }
];
