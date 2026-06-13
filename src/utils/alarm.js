let audioContext = null

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )()
  }
  return audioContext
}

export function unlockAudio() {
  const ctx = getAudioContext()
  if (ctx.state === 'suspended') {
    return ctx.resume()
  }
  return Promise.resolve()
}

function playBeep(ctx, frequency, startTime, duration) {
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()

  oscillator.type = 'sine'
  oscillator.frequency.value = frequency
  gain.gain.setValueAtTime(0.25, startTime)
  gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration)

  oscillator.connect(gain)
  gain.connect(ctx.destination)

  oscillator.start(startTime)
  oscillator.stop(startTime + duration)
}

export async function playAlarm() {
  try {
    const ctx = getAudioContext()
    await ctx.resume()

    const now = ctx.currentTime
    playBeep(ctx, 880, now, 0.2)
    playBeep(ctx, 880, now + 0.3, 0.2)
    playBeep(ctx, 660, now + 0.6, 0.35)
  } catch {
    // autoplay restrictions may block audio until user interaction
  }
}
