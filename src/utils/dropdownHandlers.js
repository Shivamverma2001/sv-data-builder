// src/utils/dropdownHandlers.js

export const handleDropdownSelect = ({
    type,
    val,
    setGlobalFont,
    setCurrentSlides,
    setCurrentSlide,
    currentSlide
  }) => {
    switch(type) {
      case 'font':
        setGlobalFont(val);
        break;
  
      case 'bgcolor':
        // When setting background color, clear background image
        setCurrentSlides(prevSlides => 
          prevSlides.map(slide => ({
            ...slide,
            layouts: slide.layouts.map(layout => ({
              ...layout,
              backgroundColor: val,
              backgroundImage: undefined // Clear background image
            }))
          }))
        );
  
        if (currentSlide) {
          setCurrentSlide(prevSlide => ({
            ...prevSlide,
            layouts: prevSlide.layouts.map(layout => ({
              ...layout,
              backgroundColor: val,
              backgroundImage: undefined // Clear background image
            }))
          }));
        }
        break;
  
      case 'bgimage':
        // When setting background image, clear background color
        const newBackgroundImage = val.startsWith('/') ? val : `/${val}`;
        
        setCurrentSlides(prevSlides => 
          prevSlides.map(slide => {
            if (slide.filterKey !== 'coverSlide') {
              return {
                ...slide,
                layouts: slide.layouts.map(layout => ({
                  ...layout,
                  backgroundImage: newBackgroundImage,
                  backgroundColor: undefined // Clear background color
                }))
              };
            }
            return slide;
          })
        );
  
        if (currentSlide && currentSlide.filterKey !== 'coverSlide') {
          setCurrentSlide(prevSlide => ({
            ...prevSlide,
            layouts: prevSlide.layouts.map(layout => ({
              ...layout,
              backgroundImage: newBackgroundImage,
              backgroundColor: undefined // Clear background color
            }))
          }));
        }
        break;
  
      case 'coverimage':
        if (currentSlide && currentSlide.filterKey === 'coverSlide') {
          // Create new layouts with updated background image
          const updatedLayouts = currentSlide.layouts.map(layout => ({
            ...layout,
            backgroundImage: val
          }));
  
          // Create new slide with updated layouts
          const updatedSlide = {
            ...currentSlide,
            layouts: updatedLayouts
          };
  
          // Update both states at once
          setCurrentSlide(updatedSlide);
          setCurrentSlides(prevSlides => 
            prevSlides.map(slide => 
              slide.filterKey === 'coverSlide' ? updatedSlide : slide
            )
          );
        }
        break;
  
      default:
        break;
    }
  };
  
  export default handleDropdownSelect;