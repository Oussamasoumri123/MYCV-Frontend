import { useState } from "react";

const LanguageSwitcher = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("Langue");

  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang === "fr" ? "Français" : "English");
    setDropdownOpen(false);
    // Ajoutez ici votre logique pour changer la langue du site
    console.log(`Langue sélectionnée : ${lang}`);
  };

  return (
    <div className="relative inline-block text-left">
      {/* Bouton principal */}
      <button
        className="flex items-center py-2 px-4 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none"
        onClick={() => setDropdownOpen((prev) => !prev)}
      >
        {/* Icône de globe */}
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 text-gray-600 mr-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
        </svg>

        {/* Langue sélectionnée */}
        <span className="text-gray-700">{selectedLanguage}</span>
        {/* Icône chevron */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 ml-2 text-gray-600"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.707a1 1 0 011.414 0L10 11l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Menu déroulant */}
      {dropdownOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-40">
          <button
            className="block w-full text-left py-2 px-4 hover:bg-gray-100 focus:outline-none"
            onClick={() => handleLanguageChange("fr")}
          >
            🇫🇷 Français
          </button>
          <button
            className="block w-full text-left py-2 px-4 hover:bg-gray-100 focus:outline-none"
            onClick={() => handleLanguageChange("en")}
          >
            🇬🇧 English
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
