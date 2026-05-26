// data/brandsData.ts

import assetsMap from './assetsMap.json';

export interface Shade {
  id: string;
  name: string;
  collection: string;
  color: string;
  nailpolish: string;
  hand: string | null;
}

export interface DissolvantProduct {
  id: string;
  name: string;
  collection: string;
  nailpolish: string;
  color: string;
  titleEn: string;
  titleFr: string;
  descriptionEn: string;
  descriptionFr: string;
}

const getUrl = (subpath: string, filename: string): string => `/assets/${subpath}/${filename}`;

const handImagesMap: Record<string, string> = {};

const populateHands = (files: string[] | undefined, subpath: string) => {
  if (!files) return;
  files.forEach((filename) => {
    const match = filename.match(/Main[-_](\d+)/i);
    if (match) {
      handImagesMap[match[1]] = getUrl(subpath, filename);
    }
  });
};

populateHands(assetsMap.newNudeHands, 'newPhotos/Main _ Nude');
populateHands(assetsMap.newOneTouchHands, 'newPhotos/Main _ One Touche');

const parseNailPolishFile = (
  filename: string,
  subpath: string,
  collectionName: string
): Shade => {
  const fileUrl = getUrl(subpath, filename);
  const nameWithoutExt = filename.replace(/\s*\.png$/, '');

  const match = nameWithoutExt.match(/N°?(\d+(?:_\d+)?)[-_]([a-fA-F0-9]{6})/);

  let id = nameWithoutExt;
  let hex = '#000000';
  let numberPart = nameWithoutExt;

  if (match) {
    numberPart = match[1];
    hex = `#${match[2]}`;
    id = `${collectionName}_${numberPart}`;
  } else {
    const parts = nameWithoutExt.split('-');
    if (parts.length >= 2) {
      numberPart = parts[0].replace('N°', '').trim();
      hex = `#${parts[parts.length - 1].trim()}`;
      id = `${collectionName}_${numberPart}`;
    }
  }

  return {
    id: id,
    name: `Shade N°${numberPart.replace('_', '.')}`,
    collection: collectionName,
    color: hex,
    nailpolish: fileUrl,
    hand: handImagesMap[numberPart.split('_')[0]] || null,
  };
};

const sortShades = (a: Shade, b: Shade): number => {
  const getNum = (idStr: string): number => {
    const parts = idStr.split('_');
    if (parts.length > 1) {
      return parseFloat(parts[1].replace('_', '.'));
    }
    return 0;
  };
  return getNum(a.id) - getNum(b.id);
};

export const nudeShades: Shade[] = (assetsMap.nude || [])
  .map((filename) => parseNailPolishFile(filename, 'newPhotos/Nude', 'Nude'))
  .sort(sortShades);

export const oneTouchShades: Shade[] = (assetsMap.oneTouch || [])
  .map((filename) => parseNailPolishFile(filename, 'newPhotos/One Touch', 'One_Touch'))
  .sort(sortShades);

const dissolvantDetails: Record<
  string,
  {
    titleEn: string;
    titleFr: string;
    descriptionEn: string;
    descriptionFr: string;
  }
> = {
  "1": {
    titleEn: "Gentle Aloe Vera Polish Remover",
    titleFr: "Dissolvant Doux à l'Aloe Vera",
    descriptionEn: "Nourishing, acetone-free formula infused with organic aloe vera extracts to gently cleanse polish while restoring cuticle hydration.",
    descriptionFr: "Formule douce et nourrissante sans acétone enrichie en aloe vera pour nettoyer le vernis tout en préservant l'hydratation."
  },
  "2": {
    titleEn: "Strengthening Sweet Almond Oil Remover",
    titleFr: "Dissolvant Fortifiant à l'Amande Douce",
    descriptionEn: "Fortified with Vitamin E and sweet almond oil to actively reinforce thin, brittle nails while gently removing color.",
    descriptionFr: "Fortifié à l'huile d'amande douce et à la vitamine E pour fortifier activement les ongles fragiles tout en retirant la couleur."
  },
  "3": {
    titleEn: "Extra Strength Professional Action Remover",
    titleFr: "Dissolvant Extra-Fort Action Professionnelle",
    descriptionEn: "High-performance formula engineered to instantly dissolve stubborn glitters, dark colors, and gel-like longwear nail polish.",
    descriptionFr: "Formule haute performance conçue pour dissoudre instantanément les paillettes tenaces, les teintes sombres et les vernis longue tenue."
  },
  "4": {
    titleEn: "Acetone-Free Sensitive Nail Polish Remover",
    titleFr: "Dissolvant Doux Sans Acétone Ongles Sensibles",
    descriptionEn: "An ultra-gentle, non-drying cleanser formulated specifically for thin, sensitive nails, acrylics, and natural extensions.",
    descriptionFr: "Un soin nettoyant doux, protecteur et non desséchant formulé spécialement pour les ongles sensibles et faux ongles."
  },
  "5": {
    titleEn: "Lavender Aromatherapy Polish Remover",
    titleFr: "Dissolvant Relaxant Aromathérapie à la Lavande",
    descriptionEn: "Soothing lavender-scented treatment that effortlessly removes polish while protecting nail bed moisture and relaxing the senses.",
    descriptionFr: "Traitement apaisant délicatement parfumé à la lavande qui élimine le vernis sans dessécher l'ongle tout en relaxant les sens."
  },
  "6": {
    titleEn: "Lemon Radiance Brightening Remover",
    titleFr: "Dissolvant Clarifiant au Citron Éclat",
    descriptionEn: "Infused with lemon citrus extracts to clarify yellowed nail plates, revealing a healthy-looking, naturally bright nail bed.",
    descriptionFr: "Enrichi en huiles de citron pour clarifier les ongles jaunis, révélant un aspect sain et éclatant de santé."
  }
};

export const dissolvantImages: DissolvantProduct[] = (assetsMap.dissolvants || [])
  .map((filename) => {
    const nameWithoutExt = filename.replace(/\.\w+$/, '');
    const details = dissolvantDetails[nameWithoutExt] || {
      titleEn: `Premium Dissolvant N°${nameWithoutExt}`,
      titleFr: `Dissolvant Premium N°${nameWithoutExt}`,
      descriptionEn: "Gentle nail polish remover formula to clean and nurture your nails.",
      descriptionFr: "Formule douce pour éliminer le vernis tout en prenant soin de vos ongles."
    };
    return {
      id: `Dissolvant_${nameWithoutExt}`,
      name: `Dissolvant ${nameWithoutExt}`,
      collection: 'Dissolvants',
      nailpolish: getUrl('newPhotos/Dissolvants', filename),
      color: '#ffffff',
      ...details
    };
  })
  .sort((a, b) => {
    if (typeof a.name === 'string' && typeof b.name === 'string') {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

export const allBrandsData = {
  nude: nudeShades,
  oneTouch: oneTouchShades,
  dissolvant: dissolvantImages,
};
