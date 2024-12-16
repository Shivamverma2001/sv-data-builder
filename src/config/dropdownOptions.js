// src/config/dropdownOptions.js

export const dropdownOptions = [
    {
      category: "Font",
      items: [
        { 
          label: "Arial", 
          value: "font:Arial", 
          preview: "/fonts/Arial.png"
        },
        { 
          label: "Times New Roman", 
          value: "font:Times New Roman", 
          preview: "/fonts/timesNewRoman.jpeg"
        },
        { 
          label: "Raleway", 
          value: "font:Raleway", 
          preview: "/fonts/Raleway.png"
        },
      ]
    },
    {
      category: "Background Color",
      items: [
        { label: "White", value: "bgcolor:#ffffff", preview: "#ffffff" },
        { label: "Light Gray", value: "bgcolor:#f5f5f5", preview: "#f5f5f5" },
        { label: "Light Blue", value: "bgcolor:#e3f2fd", preview: "#e3f2fd" },
      ]
    },
    {
      category: "Background Image",
      items: [
        { label: "Image 1", value: "bgimage:/coverImage1.png", preview: "/coverImage1.png" },
        { label: "Image 2", value: "bgimage:/coverImage2.png", preview: "/coverImage2.png" },
        { label: "Image 3", value: "bgimage:/coverImage3.png", preview: "/coverImage3.png" },
        { label: "Image 4", value: "bgimage:/coverImage4.webp", preview: "/coverImage4.webp" },
        { label: "Image 5", value: "bgimage:/coverImage5.webp", preview: "/coverImage5.webp" },
      ]
    },
    {
      category: "Cover Image",
      items: [
        { label: "Cover 1", value: "coverimage:/coverImage1.png", preview: "/coverImage1.png" },
        { label: "Cover 2", value: "coverimage:/coverImage2.png", preview: "/coverImage2.png" },
        { label: "Cover 3", value: "coverimage:/coverImage3.png", preview: "/coverImage3.png" },
      ]
    },
  ];
  
  export default dropdownOptions;