import { describe, expect, it } from 'vitest'
import { findCase, studyCases } from '../shared/cases/catalog'
import { caseDfa, caseGraph, gradeCase, reachable, routeCost, wordVerdicts } from '../shared/cases/grade'
import type { StudyCase } from '../shared/types/studyCase'

function studyCase<TKind extends StudyCase['kind']>(id: string, kind: TKind): Extract<StudyCase, { kind: TKind }> {
  const found = findCase(id)
  if (found?.kind !== kind) throw new Error(`${id} bukan studi kasus ${kind}`)
  return found as Extract<StudyCase, { kind: TKind }>
}

const angkot = studyCase('angkot-alun-alun', 'route')
const courier = studyCase('kurir-tercepat', 'route')
const blackout = studyCase('listrik-padam', 'reach')
const network = studyCase('internet-desa', 'tree')
const vending = studyCase('mesin-minuman', 'words')

describe('study case catalog', () => {
  it('covers every topic once with a valid model and a place for every node', () => {
    expect(studyCases.map(item => item.topic)).toEqual(['bfs', 'dfs', 'dijkstra', 'prim', 'dfa'])
    for (const item of studyCases) {
      if (item.kind === 'words') {
        expect(caseDfa(item).states.length).toBeGreaterThan(0)
        continue
      }
      const graph = caseGraph(item)
      expect(Object.keys(item.places).sort()).toEqual([...graph.nodes].sort())
      for (const place of Object.values(item.places)) {
        expect(place.x).toBeGreaterThanOrEqual(40)
        expect(place.x).toBeLessThanOrEqual(400)
        expect(place.y).toBeGreaterThanOrEqual(40)
        expect(place.y).toBeLessThanOrEqual(360)
      }
      if (item.kind !== 'tree') expect(graph.nodes[0]).toBe(item.start)
    }
  })
})

describe('route cases', () => {
  it('BFS counts rides, so the Dago detour beats the straight Cihampelas road', () => {
    expect(routeCost(angkot, ['LDG', 'SBD', 'CHP', 'STA', 'ALN'])).toBe(4)
    expect(gradeCase(angkot, ['LDG', 'SBD', 'CHP', 'STA', 'ALN'])).toMatchObject({ solved: false, detail: expect.stringContaining('hanya 3 angkot') })
    expect(gradeCase(angkot, ['LDG', 'DGO', 'GSB', 'ALN']).solved).toBe(true)
  })

  it('Dijkstra adds minutes, so the jammed direct road loses', () => {
    expect(routeCost(courier, ['GDG', 'BBK', 'SPR', 'CMB'])).toBe(40)
    expect(gradeCase(courier, ['GDG', 'BBK', 'SPR', 'CMB']).solved).toBe(false)
    expect(gradeCase(courier, ['GDG', 'BBK', 'SPR', 'DGO', 'CMB'])).toMatchObject({ solved: true, detail: expect.stringContaining('26 menit') })
  })

  it('rejects routes that jump, loop, or stop early', () => {
    expect(routeCost(angkot, ['LDG', 'ALN'])).toBeUndefined()
    expect(gradeCase(angkot, ['LDG', 'ALN']).solved).toBe(false)
    expect(gradeCase(angkot, ['LDG', 'DGO', 'LDG', 'DGO', 'GSB', 'ALN']).solved).toBe(false)
    expect(gradeCase(angkot, ['LDG', 'DGO', 'GSB']).title).toBe('Rute belum sampai')
    expect(gradeCase(angkot, ['DGO', 'GSB', 'ALN']).solved).toBe(false)
  })
})

describe('reach case', () => {
  it('lights only the nodes DFS reaches from the substation', () => {
    expect([...reachable(blackout)].sort()).toEqual(['GRD', 'MSJ', 'PRM', 'PSR', 'SKL'])
    expect(gradeCase(blackout, ['PSR', 'SKL', 'MSJ', 'PRM']).solved).toBe(true)
  })

  it('explains extra and missing marks', () => {
    expect(gradeCase(blackout, ['PSR', 'SKL', 'MSJ', 'PRM', 'RSU']).detail).toContain('1 titik yang kamu tandai tidak tersambung')
    expect(gradeCase(blackout, ['PSR', 'SKL']).detail).toContain('2 titik yang tersambung belum kamu tandai')
  })
})

describe('tree case', () => {
  const cheapest = ['PKM SKL', 'LPG PSR', 'BLD PKM', 'MSJ PSR', 'MSJ PKM']

  it('accepts the 15 million network in any order', () => {
    expect(gradeCase(network, cheapest)).toMatchObject({ solved: true, detail: expect.stringContaining('15 juta rupiah') })
    expect(gradeCase(network, [...cheapest].reverse()).solved).toBe(true)
  })

  it('separates a split network, a cycle, and a costlier tree', () => {
    expect(gradeCase(network, cheapest.slice(1)).title).toBe('Belum tersambung semua')
    expect(gradeCase(network, [...cheapest, 'BLD SKL']).title).toBe('Ada kabel yang berlebih')
    expect(gradeCase(network, ['PKM SKL', 'LPG PSR', 'BLD PKM', 'MSJ PSR', 'MSJ SKL'])).toMatchObject({ solved: false, detail: expect.stringContaining('16 juta rupiah') })
  })
})

describe('words case', () => {
  it('accepts a coin sequence only when it ends on exactly Rp3.000', () => {
    expect(wordVerdicts(vending)).toEqual([true, true, false, false, false, true])
    expect(gradeCase(vending, [true, true, false, false, false, true]).solved).toBe(true)
    expect(gradeCase(vending, [true, true, false, false, true, true]).detail).toContain('1 dari 6')
  })
})

describe('untrusted answers', () => {
  it('fails safely on malformed input', () => {
    const junk: unknown[] = [null, 'LDG', 42, { 0: 'LDG' }, [1, 2, 3], Array.from({ length: 1000 }, () => 'LDG')]
    for (const item of studyCases) {
      for (const answer of junk) expect(gradeCase(item, answer).solved).toBe(false)
    }
    expect(gradeCase(vending, ['true', 'true', 'false', 'false', 'false', 'true']).solved).toBe(false)
  })
})
