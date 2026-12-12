import { describe, expect, it } from 'vitest'
import { battles, findBattle } from '../shared/battles/catalog'
import { battleScore, battleWords, isSolved, MAX_SOURCE, runBattle } from '../shared/battles/evaluate'
import type { DfaBattle } from '../shared/types/battle'

const REFERENCES: Readonly<Record<string, string>> = {
  'lampu-tangga': 'start m\naccept n\nm t n\nn t m',
  'trayek-baru': 'TRM PSR\nTRM STA\nPSR KMP\nPSR ALN\nSTA RS\nRS TMN',
  'bit-paritas': 'start g\naccept g\ng 0 g\ng 1 j\nj 0 j\nj 1 g',
  'pintu-putar': 'start L\naccept L U\nL k U\nU k U\nU d L',
  'rute-ambulans': 'RS SKM 4\nRS CBD 2\nCBD MKS 3\nCBD SDG 6\nMKS WGN 2\nSDG CPR 1',
  'mesin-minuman': 'start r0\naccept r3\nr0 1 r1\nr0 2 r2\nr1 1 r2\nr1 2 r3\nr2 1 r3',
  'jaringan-listrik': 'GRD SKL 2\nSKL WRG 5\nGRD MSJ 3\nMSJ PSR 1\nPSR KBN 4',
  'patroli-malam': 'POS LAB\nPOS REK\nLAB AUL\nAUL PRP\nREK KTN\nREK MSJ',
  'kelipatan-tiga': 'start r0\naccept r0\nr0 0 r0\nr0 1 r1\nr1 0 r2\nr1 1 r0\nr2 0 r1\nr2 1 r2',
}

function battle(id: string) {
  const found = findBattle(id)
  if (!found) throw new Error(`battle ${id} tidak ada`)
  return found
}

describe('battle catalog', () => {
  it('has a reference design that scores exactly 1000 at par for every battle', () => {
    expect(Object.keys(REFERENCES).sort()).toEqual(battles.map(item => item.id).sort())
    for (const item of battles) {
      const result = runBattle(item, REFERENCES[item.id] ?? '')
      expect(result.errors, item.id).toEqual([])
      expect(result.matched, item.id).toBe(result.total)
      expect(result.size, item.id).toBe(item.par)
      expect(result.score, item.id).toBe(1000)
    }
  })

  it('keeps graph targets consistent with their maps', () => {
    for (const item of battles) {
      if (item.kind !== 'graph') continue
      const places = Object.keys(item.places).sort()
      expect([...item.order].sort(), item.id).toEqual(places)
      expect(Object.keys(item.values).sort(), item.id).toEqual(places)
      expect(item.order[0], item.id).toBe(item.start)
    }
  })

  it('lists every word up to the length limit in short-lex order', () => {
    const light = battle('lampu-tangga') as DfaBattle
    expect(battleWords(light)).toHaveLength(13)
    const parity = battle('bit-paritas') as DfaBattle
    expect(battleWords(parity).slice(0, 7)).toEqual(['', '0', '1', '00', '01', '10', '11'])
    expect(battleWords(parity)).toHaveLength(255)
  })
})

describe('battle scoring', () => {
  it('caps unfinished designs at 400 and rewards small finished ones up to 1000', () => {
    expect(battleScore(0, 7, 3, 6)).toBe(0)
    expect(battleScore(6, 7, 3, 6)).toBe(342)
    expect(battleScore(7, 7, 6, 6)).toBe(1000)
    expect(battleScore(7, 7, 8, 6)).toBe(900)
    expect(battleScore(7, 7, 4, 6)).toBe(1000)
    expect(isSolved(599)).toBe(false)
    expect(isSolved(600)).toBe(true)
  })

  it('charges extra roads but still counts a correct design as solved', () => {
    const result = runBattle(battle('trayek-baru'), `${REFERENCES['trayek-baru']}\nTMN KMP`)
    expect(result).toMatchObject({ matched: 7, size: 7, score: 600 + Math.round(400 * 6 / 7) })
  })

  it('gives partial credit node by node', () => {
    const swapped = runBattle(battle('trayek-baru'), 'TRM PSR\nTRM STA\nPSR KMP\nSTA ALN\nSTA RS\nRS TMN')
    expect(swapped.order).toEqual(['TRM', 'PSR', 'STA', 'KMP', 'ALN', 'RS', 'TMN'])
    expect(swapped).toMatchObject({ matched: 5, score: Math.floor(400 * 5 / 7) })
  })

  it('counts DFA transitions and accepts a design with a needless state as long as it matches', () => {
    const bloated = 'start L\naccept L U\nL k U\nU k U\nU d L\nL d X\nX k X\nX d X'
    expect(runBattle(battle('pintu-putar'), bloated)).toMatchObject({ matched: 255, size: 6, score: 800 })
  })
})

describe('battle input', () => {
  it('reports unknown places, foreign symbols, bad lines and oversized input', () => {
    expect(runBattle(battle('trayek-baru'), 'TRM XYZ').errors[0]).toContain('XYZ bukan titik di peta')
    expect(runBattle(battle('lampu-tangga'), 'start a\naccept b\na x b').errors[0]).toContain('Simbol "x"')
    expect(runBattle(battle('rute-ambulans'), 'RS').errors[0]).toContain('Baris 1')
    expect(runBattle(battle('rute-ambulans'), 'RS SKM 4\n'.repeat(200)).errors).toEqual([`Definisi maksimal ${MAX_SOURCE} karakter.`])
  })

  it('treats an empty editor as a blank start rather than an error', () => {
    for (const item of battles) {
      expect(runBattle(item, '  \n ')).toMatchObject({ errors: [], matched: 0, score: 0 })
    }
  })
})
