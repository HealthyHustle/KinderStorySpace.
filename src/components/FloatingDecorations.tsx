import React from 'react';
import { assetUrl } from '../utils/assets';

interface FloatingDecorationsProps {
  variant?: 'home' | 'subpage' | 'auth';
}

export const FloatingDecorations: React.FC<FloatingDecorationsProps> = ({ variant = 'subpage' }) => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* 3D Pastel Floating Spheres & Rings */}
      <div
        className="absolute -top-10 -left-10 w-44 h-44 rounded-full opacity-55 animate-float-slow"
        style={{ background: 'radial-gradient(circle at 35% 30%, #FFFFFF, #B8E8FF 70%, #8ED8F5)' }}
      />
      <div
        className="absolute top-28 right-6 w-20 h-20 rounded-full border-[10px] border-[#C9B9F5]/65 opacity-80 animate-float-reverse hidden lg:block"
      />
      <div
        className="absolute bottom-24 left-8 w-16 h-16 rounded-full opacity-75 animate-float-reverse hidden xl:block"
        style={{ background: 'radial-gradient(circle at 30% 30%, #FFF7CE, #FFD66B)' }}
      />
      <div
        className="absolute bottom-14 right-10 w-24 h-24 rounded-full opacity-55 animate-float-slow hidden lg:block"
        style={{ background: 'radial-gradient(circle at 35% 30%, #FFE4F2, #F5A7CE)' }}
      />

      {/* Provided `aset item/` Floating Decorative Elements placed proportionally along sides */}
      {variant === 'home' && (
        <>
          <img
            src={assetUrl('assets/items/pergi-lagi.png')}
            alt=""
            className="hidden 2xl:block absolute top-32 left-5 w-24 h-24 object-contain drop-shadow-lg opacity-90 animate-float-slow"
          />
          <img
            src={assetUrl('assets/items/mainan.png')}
            alt=""
            className="hidden 2xl:block absolute top-[46%] right-4 w-24 h-24 object-contain drop-shadow-lg opacity-90 animate-float-reverse"
          />
          <img
            src={assetUrl('assets/items/gambar.png')}
            alt=""
            className="hidden 2xl:block absolute bottom-28 left-6 w-20 h-20 object-contain drop-shadow-md opacity-85 animate-float-reverse"
          />
          <img
            src={assetUrl('assets/items/dengarkan.png')}
            alt=""
            className="hidden 2xl:block absolute bottom-36 right-8 w-18 h-18 object-contain drop-shadow-md opacity-85 animate-float-slow"
          />
        </>
      )}

      {variant === 'auth' && (
        <>
          <img
            src={assetUrl('assets/items/pergi-lagi.png')}
            alt=""
            className="hidden xl:block absolute top-24 left-10 w-24 h-24 object-contain drop-shadow-lg opacity-85 animate-float-slow"
          />
          <img
            src={assetUrl('assets/items/mainan.png')}
            alt=""
            className="hidden xl:block bottom-20 left-14 absolute w-24 h-24 object-contain drop-shadow-lg opacity-85 animate-float-reverse"
          />
          <img
            src={assetUrl('assets/items/rantang.png')}
            alt=""
            className="hidden xl:block top-28 right-14 absolute w-20 h-20 object-contain drop-shadow-lg opacity-85 animate-float-reverse"
          />
          <img
            src={assetUrl('assets/items/gambar.png')}
            alt=""
            className="hidden xl:block bottom-24 right-12 absolute w-24 h-24 object-contain drop-shadow-lg opacity-85 animate-float-slow"
          />
        </>
      )}
    </div>
  );
};
