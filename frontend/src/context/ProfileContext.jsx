import React, { createContext, useContext, useState } from 'react';

const ProfileContext = createContext();

const PHOTO_KEY = 'numl-student-photo';
const NAME_KEY = 'numl-student-name';

export function ProfileProvider({ children }) {
  const [studentName, setStudentNameState] = useState(() => {
    return localStorage.getItem(NAME_KEY) || 'Abdul Basit';
  });

  const [photo, setPhotoState] = useState(() => {
    return localStorage.getItem(PHOTO_KEY) || '';
  });

  const setStudentName = (name) => {
    const clean = name?.trim() || 'Abdul Basit';
    setStudentNameState(clean);
    localStorage.setItem(NAME_KEY, clean);
  };

  const uploadPhoto = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      setPhotoState(dataUrl);
      try {
        localStorage.setItem(PHOTO_KEY, dataUrl);
      } catch {
        // Ignore quota errors for very large images; keep in memory for this session
      }
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setPhotoState('');
    localStorage.removeItem(PHOTO_KEY);
  };

  const initials = studentName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || 'AB';

  return (
    <ProfileContext.Provider
      value={{ studentName, setStudentName, photo, uploadPhoto, removePhoto, initials }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
