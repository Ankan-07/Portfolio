type Context = CanvasRenderingContext2D
const tau = Math.PI * 2
const size = 260
const half = size / 2

function box(
  c: Context,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | CanvasGradient,
  stroke?: string,
  width = 1,
) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fillStyle = fill
  c.fill()
  if (stroke) {
    c.lineWidth = width
    c.strokeStyle = stroke
    c.stroke()
  }
}

function line(c: Context, points: number[], color: string, width = 1) {
  c.beginPath()
  c.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  c.strokeStyle = color
  c.lineWidth = width
  c.stroke()
}

function dot(c: Context, x: number, y: number, r: number, color: string) {
  c.beginPath()
  c.arc(x, y, r, 0, tau)
  c.fillStyle = color
  c.fill()
}

function gradient(c: Context, colors: string[], x: number, y: number) {
  const g = c.createLinearGradient(-x, -y, x, y)
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
  return g
}

function chip(c: Context) {
  const metal = gradient(c, ['#ccc', '#343434', '#999', '#333', '#ccc'], 62, -10)
  for (let i = 0; i < 4; i++) {
    c.rotate(tau / 4)
    for (let j = -11; j <= 11; j++) {
      const x = j * 4
      box(c, x - 1, 52, 2, 10, 0.7, '#939393')
      box(c, x - 1, 56, 2, 2, 0.5, '#e5e5e5')
    }
  }
  box(c, -56, -56, 112, 112, 7, '#080808', '#999')
  box(c, -53, -53, 106, 106, 6, metal)
  box(c, -51, -51, 102, 102, 5, gradient(c, ['#393939', '#111', '#060606'], 15, 60), '#050505')
  box(c, -45, -45, 90, 90, 4, '#0000', '#ffffff25')
  dot(c, -39, 39, 1.5, '#bbb')
  c.rotate(-Math.PI / 4)
  c.fillStyle = '#fff'
  c.shadowColor = '#ffffffa0'
  c.shadowBlur = 12
  c.beginPath()
  c.moveTo(-31, -12)
  c.lineTo(0, -29)
  c.lineTo(31, -12)
  c.lineTo(0, 5)
  c.fill()
  for (const h of [0, 12]) {
    line(c, [-29, h, 0, h + 16, 29, h], '#fff', 5)
  }
  c.shadowBlur = 0
}

function texture(layer: number) {
  const surface = document.createElement('canvas')
  surface.width = surface.height = 810
  const c = surface.getContext('2d')!
  c.translate(405, 405)
  c.scale(3, 3)
  const fill =
    layer === 1
      ? ['#50505095', '#171717df', '#4b4b4baa']
      : ['#404040', '#191919', '#101010', '#252525']
  box(c, -half, -half, size, size, 16, gradient(c, fill, 110, 55), '#bfbfbf', 1.6)
  box(c, -126, -126, 252, 252, 13, '#0002', '#ffffff42')
  box(c, -119, -119, 238, 238, 9, '#0001', '#ffffff30')
  if (layer === 1) {
    for (let i = -18; i <= 18; i++)
      for (let j = -18; j <= 18; j++) {
        dot(c, i * 6.2, j * 6.2, 0.75, (i + j) % 4 ? '#ffffff55' : '#fff')
      }
  } else {
    for (let side = 0; side < 4; side++) {
      c.rotate(tau / 4)
      for (let i = -10; i <= 10; i++) {
        const x = i * 4
        const end = x * 2.55
        const y = 107 - Math.abs(i % 3) * 6
        const color = i % 4 ? '#ffffff50' : '#ffffffab'
        line(c, [x, 56, x, 76 - Math.abs(i) * 1.5, end, y - 8, end, y], color, 0.85)
        dot(c, end, y, 1.7, color)
        if (i % 3 === 0) box(c, end - 3, 110, 6, 2, 0.5, '#aaa')
      }
      for (let i = 0; i < 5; i++) {
        line(c, [60 + i * 6, 56, 60 + i * 6, 60, 96 + i * 4, 96 - i * 6], '#ffffff44', 0.7)
      }
      dot(c, 112, 112, 4.5, '#050505')
      dot(c, 112, 112, 3, '#777')
      line(c, [110, 110, 114, 114], '#111', 1.6)
    }
    if (layer === 2) chip(c)
  }
  return surface
}

export function createScene(canvas: HTMLCanvasElement, light: boolean) {
  const c = canvas.getContext('2d')!
  const faces = [0, 1, 2].map(texture)
  const ink = light ? '0,0,0' : '255,255,255'
  const haze = c.createRadialGradient(0, 0, 40, 0, 0, 335)
  haze.addColorStop(0, 'rgba(' + ink + ',.14)')
  haze.addColorStop(1, 'rgba(' + ink + ',0)')
  const metal = gradient(
    c,
    ['#666', '#161616', '#343434', '#121212', '#454545', '#101010', '#050505', '#292929', '#999'],
    180,
    0,
  )
  metal.addColorStop(0.494, '#333')
  metal.addColorStop(0.52, '#090909')
  const glint = gradient(c, ['#eee', '#555', '#aaa', '#fff', '#aaa', '#555', '#eee'], 180, 0)
  const led = c.createRadialGradient(0, 0, 0, 0, 0, 11)
  led.addColorStop(0, '#ffffffee')
  led.addColorStop(0.24, '#ffffff66')
  led.addColorStop(1, '#ffffff00')
  function spark(x: number, y: number, r: number) {
    c.save()
    c.translate(x, y)
    c.scale(r / 2, r / 2)
    c.fillStyle = led
    c.fillRect(-11, -11, 22, 22)
    dot(c, 0, 0, 1.7, 'white')
    c.restore()
  }

  return (time: number, rotation: number, elevation: number) => {
    const scale = canvas.width / 640
    c.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2)
    c.clearRect(-320, -280, 640, 560)
    const angle = Math.PI / 4 + rotation
    const cos = Math.cos(angle),
      sin = Math.sin(angle)
    const a = cos,
      b = sin * elevation,
      d = cos * elevation,
      e = -sin
    const ground = 124
    const base = 94 + Math.sin(time * tau) * 3
    c.fillStyle = haze
    c.fillRect(-320, -280, 640, 560)
    c.save()
    c.transform(a, b, e, d, 0, ground)
    for (let i = -16; i <= 16; i++) {
      line(c, [i * 36, -560, i * 36, 560], 'rgba(' + ink + ',.105)', 0.8)
      line(c, [-560, i * 36, 560, i * 36], 'rgba(' + ink + ',.105)', 0.8)
      for (let j = -10; j <= 10; j++)
        if ((i + j) % 3 === 0) dot(c, i * 36, j * 36, 1.6, 'rgba(' + ink + ',.36)')
    }
    for (let i = 0; i < 4; i++) {
      c.rotate(tau / 4)
      for (let j = -2; j <= 2; j++) {
        const x = j * 36,
          dir = j < 0 ? -1 : 1,
          h = 165 + ((i * 3 + j + 2) % 5) * 16
        const dx = dir * (36 + 18 * (j % 2))
        line(c, [x, 100, x, h, x + dx, h + Math.abs(dx), x + dx, 490], 'rgba(' + ink + ',.35)', 1.3)
        const t = ((time * 2 + (i * 5 + j) * 0.158 + 1) % 1) * 345 + 112
        const offset = dir * Math.max(0, Math.min(Math.abs(dx), t - h))
        if (light) dot(c, x + offset, t, 3, '#555')
        else spark(x + offset, t, 3)
      }
    }
    c.restore()
    const heights = [
      base,
      -4 + Math.sin(time * tau - 0.6) * 5,
      -103 + Math.sin(time * tau - 1.1) * 7,
    ]
    for (let n = 0; n < 3; n++) {
      const y = heights[n],
        thick = [24, 13, 19][n]
      if (n > 0) {
        for (let i = 0; i < 4; i++)
          for (let j = -2; j <= 2; j++) {
            const x0 = i % 2 ? j * 46 : (i - 1) * 113
            const y0 = i % 2 ? (i - 2) * 113 : j * 46
            const x = a * x0 + e * y0,
              sy = b * x0 + d * y0
            const top = y + sy + thick,
              bottom = heights[n - 1] + sy
            c.setLineDash([2, 4])
            line(c, [x, top, x, bottom], 'rgba(' + ink + ',.44)', 0.85)
            c.setLineDash([])
            const t = (time * 4 + (i * 5 + j + 10) * 0.379) % 1
            if (!light) spark(x, bottom - (bottom - top) * t, 1.6)
            else dot(c, x, bottom - (bottom - top) * t, 1.4, '#555')
          }
      }
      c.save()
      c.translate(0, y)
      const plate = new Path2D()
      const square = new Path2D()
      square.roundRect(-half, -half, size, size, 16)
      plate.addPath(square, new DOMMatrix([a, b, e, d, 0, 0]))
      c.fillStyle = n === 1 ? '#343434' : metal
      c.strokeStyle = glint
      c.lineWidth = 1
      c.save()
      c.translate(0, thick)
      c.stroke(plate)
      c.restore()
      for (let i = thick; i >= 0; i--) {
        c.save()
        c.translate(0, i)
        c.fill(plate)
        if (i === thick - 3 || i === 3) {
          c.strokeStyle = i === 3 ? '#080808' : '#888'
          c.stroke(plate)
        }
        c.restore()
      }
      for (let side = 0; side < 2; side++) {
        c.save()
        if (side === 0) c.transform(a, b, 0, 1, e * half, d * half)
        else c.transform(-e, -d, 0, 1, a * half, b * half)
        if (n === 1) {
          box(c, -111, 4, 222, 4, 2, '#dedede')
          box(c, -105, 5, 210, 1, 0, '#fff')
        } else {
          for (let i = 0; i < 24; i++)
            box(c, -38 + i * 3.35, 6, 1.8, thick - 11, 0.8, '#000', '#ffffff20', 0.5)
          if (side === 0) {
            for (let i = 0; i < 3; i++) spark(-100 + i * 10, thick / 2, 2.4)
            box(c, 67, thick / 2 - 1, 37, 2, 1, '#999')
          } else {
            box(c, 59, thick / 2 - 2, 47, 4, 1, '#070707', '#555', 0.7)
            box(c, -103, thick / 2 - 1, 31, 2, 1, '#fff')
          }
        }
        c.restore()
      }
      c.transform(a, b, e, d, 0, 0)
      c.drawImage(faces[n], -135, -135, 270, 270)
      c.restore()
    }
  }
}
