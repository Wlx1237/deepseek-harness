/** Platform keys match the AiToEarn creator profile store. */
export const platforms = {
  xhs: { icon: 'xhs', kinds: ['image', 'video'] },
  KWAI: { icon: 'ks', kinds: ['image', 'video'] },
  douyin: { icon: 'douyin', kinds: ['image', 'video'] },
  wxSph: { icon: 'wx-sph', kinds: ['image', 'video'] },
}

export function requirePlatform(platform) {
  if (typeof platform !== 'string' || !Object.hasOwn(platforms, platform)) throw new RangeError('PLATFORM')
  return platforms[platform]
}
