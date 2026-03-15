import exifr from 'exifr';

export default (image) => exifr.parse(image);
