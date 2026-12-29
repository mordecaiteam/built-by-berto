const files = import.meta.glob('../assets/gallery/*', { eager: true, query: '?url', import: 'default' })
const url = (file) => files[`../assets/gallery/${file}`]

// src is the tile shown in grids. full is the larger version, loaded only when a visitor enlarges it.
const photo = (id, alt) => ({ id, type: 'image', src: url(`${id}-sm.webp`), full: url(`${id}.webp`), width: 720, height: 1280, alt })
const video = (id, alt) => ({ id, type: 'video', src: url(`${id}-sm.webm`), full: url(`${id}.webm`), poster: url(`${id}-poster.webp`), width: 720, height: 1280, alt })

export const gallery = [
  video('bmw-foam', 'Red BMW covered in foam during a hand wash'),
  photo('camry-interior', 'Clean red and black Toyota Camry interior'),
  video('sclass-foam', 'White Mercedes S-Class wheel covered in foam'),
  photo('audi-interior', 'Clean Audi Q8 driver area and floor mat'),
  photo('infiniti-finished', 'Silver Infiniti sedan after a wash'),
  video('x7-wheels', 'Black BMW X7 with clean paint and wheels'),
  photo('bmw-wheel', 'BMW alloy wheel close up'),
  photo('sclass-interior', 'Mercedes S-Class cabin with quilted leather seats'),
  video('suv-foam', 'Black SUV covered in foam'),
  photo('durango', 'Glossy black Dodge Durango parked on the street'),
  photo('sclass-wheel', 'White Mercedes S-Class with a clean wheel'),
  video('audi-exterior', 'Blue Audi Q8 with fresh glossy paint'),
  photo('x7-interior', 'BMW X7 front seats and dashboard after cleaning'),
  photo('bmw-finished', 'Matte red BMW after a detail'),
  video('infiniti-foam', 'Silver Infiniti sedan covered in soap beside the van'),
  photo('pilot-tire', 'Clean Honda tire and wheel'),
  photo('van-setup', 'Vacuum, hoses, towels and cleaning supplies on shelves inside the detailing van'),
]

export const beforeAfter = [
  { title: 'Rear seat and carpet', before: photo('rear-before', 'Rear carpet of a Nissan Rogue covered in debris'), after: photo('rear-after', 'The same Nissan Rogue rear carpet after cleaning') },
  { title: 'Driver floor mat', before: photo('mat-before', 'Dusty driver floor mat in a Nissan Rogue'), after: photo('mat-after', 'The same driver floor mat after cleaning') },
]
