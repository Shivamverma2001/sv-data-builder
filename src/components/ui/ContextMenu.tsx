import React, { useState, useEffect } from 'react';

interface MenuItem {
  label: string;
  value: string;
  preview?: string;
}

interface MenuCategory {
  category: string;
  items: MenuItem[];
}

interface ContextMenuProps {
  x: number;
  y: number;
  options: MenuCategory[];
  onSelect: (value: string) => void;
  onClose: () => void;
}

interface SubMenuState {
  category: string;
  x: number;
  y: number;
  items: MenuItem[];
}

const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, options, onSelect, onClose }) => {
  const [subMenu, setSubMenu] = useState<SubMenuState | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.context-menu-item')) {
        setSubMenu(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleCategoryClick = (category: MenuCategory, event: React.MouseEvent) => {
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    
    if (subMenu?.category === category.category) {
      setSubMenu(null);
    } else {
      const filteredItems = filterItemsByCategory(category.category, category.items);
      
      setSubMenu({
        category: category.category,
        items: filteredItems,
        x: rect.right,
        y: rect.top
      });
    }
  };

  const handleItemClick = (value: string) => {
    onSelect(value);
    setSubMenu(null);
    onClose();
  };

  const getItemStyle = (item: MenuItem) => {
    const value = item.value;
    
    if (value.startsWith('bgcolor:')) {
      return { backgroundColor: item.preview };
    }
    
    if (value.startsWith('bgimage:')) {
      return {
        backgroundImage: `url(${item.preview})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      };
    }
    
    if (value.startsWith('coverimage:')) {
      return {
        backgroundImage: `url(${item.preview})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      };
    }
    
    if (value.startsWith('font:')) {
      return {
        backgroundImage: `url(${item.preview})`,
        backgroundSize: 'contain',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      };
    }
    
    return {};
  };

  const filterItemsByCategory = (category: string, items: MenuItem[]) => {
    console.log('Category:', category);
    console.log('All Items:', items);
    
    let filteredItems;
    switch (category) {
      case 'Background Image':
        filteredItems = items.filter(item => item.value.startsWith('bgimage:'));
        break;
      case 'Cover Image':
        filteredItems = items.filter(item => item.value.startsWith('coverimage:'));
        break;
      case 'Background Color':
        filteredItems = items.filter(item => item.value.startsWith('bgcolor:'));
        break;
      case 'Font':
        filteredItems = items.filter(item => item.value.startsWith('font:'));
        break;
      default:
        filteredItems = items;
    }

    console.log('Filtered Items:', filteredItems);
    console.log('---------------------');
    return filteredItems;
  };

  return (
    <>
      <div className="fixed inset-0 z-40 bg-transparent" onClick={onClose} />
      
      {/* Main Menu */}
      <div
        className="context-menu-item fixed z-50 bg-white rounded-lg shadow-xl border border-gray-100 
          min-w-[220px] max-h-[80vh] overflow-auto py-1"
        style={{
          left: `${x}px`,
          top: `${y}px`,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
        }}
      >
        {options.map((category, categoryIndex) => (
          <div key={category.category}>
            {categoryIndex > 0 && (
              <div className="mx-2 my-1">
                <hr className="border-gray-100" />
              </div>
            )}
            <div
              className="context-menu-item px-4 py-2.5 hover:bg-gray-50 cursor-pointer 
                flex items-center justify-between group transition-colors duration-150"
              onClick={(e) => handleCategoryClick(category, e)}
            >
              <div className="flex items-center gap-3">
                {getCategoryIcon(category.category)}
                <span className="text-sm font-medium text-gray-700">
                  {category.category}
                </span>
              </div>
              <span className="text-gray-400 group-hover:text-gray-600 transition-colors duration-150">
                ›
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Sub Menu */}
      {subMenu && subMenu.items && (
        <div
          className="context-menu-item fixed z-50 bg-white rounded-lg shadow-xl border border-gray-100 
            min-w-[220px] max-h-[80vh] overflow-auto py-1"
          style={{
            left: `${subMenu.x}px`,
            top: `${subMenu.y}px`,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
          }}
        >
          {subMenu.items.map((item) => (
            <div
              key={item.value}
              className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3 
                group transition-colors duration-150"
              onClick={() => handleItemClick(item.value)}
            >
              {item.preview && (
                <div
                  className="w-6 h-6 rounded-md border border-gray-200 flex-shrink-0 
                    shadow-sm transition-transform duration-150 group-hover:scale-105"
                  style={getItemStyle(item)}
                />
              )}
              <span 
                className="text-sm text-gray-700"
                style={
                  item.value.startsWith('font:') 
                    ? { fontFamily: item.value.split(':')[1] }
                    : {}
                }
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

// Add this helper function for category icons
const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Font':
      return (
        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v18m3-6h3" />
        </svg>
      );
    case 'Background Color':
      return (
        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      );
    case 'Background Image':
      return (
        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      );
    case 'Cover Image':
      return (
        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      );
    case 'Text Tools':
      return (
        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      );
    default:
      return null;
  }
};

export default ContextMenu; 