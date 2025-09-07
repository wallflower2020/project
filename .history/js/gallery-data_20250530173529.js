/**
 * Gallery Data
 * Image sources from Pexels.com
 */
const galleryData = [
  {
    id: 1,
    title: "Mountain Valley",
    imageUrl: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg",
    tags: ["nature", "landscape"],
    author: {
      name: "James Wilson",
      avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 245,
    aspectRatio: 1.5
  },
  {
    id: 2,
    title: "City Skyline",
    imageUrl: "https://images.pexels.com/photos/7613630/pexels-photo-7613630.jpeg",
    tags: ["urban", "architecture"],
    author: {
      name: "Elena Martinez",
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 189,
    aspectRatio: 0.75
  },
  {
    id: 3,
    title: "Forest Path",
    imageUrl: "https://images.pexels.com/photos/1578750/pexels-photo-1578750.jpeg",
    tags: ["nature", "forest"],
    author: {
      name: "Marcus Lee",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 312,
    aspectRatio: 0.8
  },
  {
    id: 4,
    title: "Urban Street",
    imageUrl: "https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg",
    tags: ["urban", "street"],
    author: {
      name: "Sofia Chen",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 167,
    aspectRatio: 1.33
  },
  {
    id: 5,
    title: "Portrait Study",
    imageUrl: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
    tags: ["portrait", "people"],
    author: {
      name: "David Johnson",
      avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 426,
    aspectRatio: 0.67
  },
  {
    id: 6,
    title: "Ocean Waves",
    imageUrl: "https://images.pexels.com/photos/1295138/pexels-photo-1295138.jpeg",
    tags: ["nature", "ocean"],
    author: {
      name: "Alex Rivera",
      avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 278,
    aspectRatio: 1.5
  },
  {
    id: 7,
    title: "Modern Architecture",
    imageUrl: "https://images.pexels.com/photos/3779785/pexels-photo-3779785.jpeg",
    tags: ["urban", "architecture", "minimal"],
    author: {
      name: "Nina Williams",
      avatar: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 194,
    aspectRatio: 1.25
  },
  {
    id: 8,
    title: "Portrait in Nature",
    imageUrl: "https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg",
    tags: ["portrait", "nature"],
    author: {
      name: "Lucas Kim",
      avatar: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 351,
    aspectRatio: 0.67
  },
  {
    id: 9,
    title: "Minimalist Scene",
    imageUrl: "https://images.pexels.com/photos/5607312/pexels-photo-5607312.jpeg",
    tags: ["minimal", "architecture"],
    author: {
      name: "Hannah Garcia",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 129,
    aspectRatio: 1.5
  },
  {
    id: 10,
    title: "Travel Destination",
    imageUrl: "https://images.pexels.com/photos/2245436/pexels-photo-2245436.png",
    tags: ["travel", "nature"],
    author: {
      name: "Michael Thompson",
      avatar: "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 412,
    aspectRatio: 1.33
  },
  {
    id: 11,
    title: "Street Photography",
    imageUrl: "https://images.pexels.com/photos/1723637/pexels-photo-1723637.jpeg",
    tags: ["urban", "street"],
    author: {
      name: "Olivia Baker",
      avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 175,
    aspectRatio: 0.75
  },
  {
    id: 12,
    title: "Mountain Lake",
    imageUrl: "https://images.pexels.com/photos/2754200/pexels-photo-2754200.jpeg",
    tags: ["nature", "landscape"],
    author: {
      name: "Ryan Cooper",
      avatar: "https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 298,
    aspectRatio: 1.5
  },
  {
    id: 13,
    title: "Urban Geometry",
    imageUrl: "https://images.pexels.com/photos/3973335/pexels-photo-3973335.jpeg",
    tags: ["urban", "minimal", "architecture"],
    author: {
      name: "Emma Davis",
      avatar: "https://images.pexels.com/photos/2726111/pexels-photo-2726111.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 142,
    aspectRatio: 1.33
  },
  {
    id: 14,
    title: "Dramatic Portrait",
    imageUrl: "https://images.pexels.com/photos/1689731/pexels-photo-1689731.jpeg",
    tags: ["portrait", "people"],
    author: {
      name: "Jackson Smith",
      avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 387,
    aspectRatio: 0.67
  },
  {
    id: 15,
    title: "Travel Memories",
    imageUrl: "https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg",
    tags: ["travel", "urban"],
    author: {
      name: "Sarah Wilson",
      avatar: "https://images.pexels.com/photos/1082962/pexels-photo-1082962.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 231,
    aspectRatio: 1.25
  },
  {
    id: 16,
    title: "Serene Nature",
    imageUrl: "https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg",
    tags: ["nature", "landscape"],
    author: {
      name: "Thomas Chen",
      avatar: "https://images.pexels.com/photos/2269872/pexels-photo-2269872.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 264,
    aspectRatio: 1.5
  },
  {
    id: 17,
    title: "Urban Night",
    imageUrl: "https://images.pexels.com/photos/1519088/pexels-photo-1519088.jpeg",
    tags: ["urban", "night"],
    author: {
      name: "Maya Johnson",
      avatar: "https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 203,
    aspectRatio: 0.75
  },
  {
    id: 18,
    title: "Minimalist Still Life",
    imageUrl: "https://images.pexels.com/photos/1084510/pexels-photo-1084510.jpeg",
    tags: ["minimal", "still life"],
    author: {
      name: "Kevin Lee",
      avatar: "https://images.pexels.com/photos/1121796/pexels-photo-1121796.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1"
    },
    likes: 117,
    aspectRatio: 1.33
  }
];