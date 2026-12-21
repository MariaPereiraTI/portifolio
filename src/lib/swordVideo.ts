import hiMp4 from '../assets/video/sword-hi.mp4';
import loMp4 from '../assets/video/sword-lo.mp4';
import hiWebm from '../assets/video/sword-hi.webm';
import loWebm from '../assets/video/sword-lo.webm';
import poster from '../assets/video/poster.webp';

export { poster };

const probe = document.createElement('video');
const h264 = probe.canPlayType('video/mp4; codecs="avc1.640033"') !== '';
const wide = innerWidth * Math.min(devicePixelRatio || 1, 2) > 1500;

/** 2560 px só em telas grandes; as demais baixam a versão de 1280 px. WebM se o navegador não tocar H.264. */
export const swordSrc = h264 ? (wide ? hiMp4 : loMp4) : wide ? hiWebm : loWebm;
