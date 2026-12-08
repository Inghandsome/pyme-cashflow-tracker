import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import PublicDemo from './PublicDemo'

describe('Public demo', () => {
    it('shows fictional sample movements without login or editing controls', () => {
        const markup = renderToStaticMarkup(
            h(MemoryRouter, null, h(PublicDemo, { page: 'transactions' })),
        )

        expect(markup).toContain('DEMO PÚBLICA · SOLO LECTURA')
        expect(markup).toContain('Datos completamente ficticios.')
        expect(markup).toContain('Compra de madera')
        expect(markup).toContain('href="/demo"')
        expect(markup).not.toContain('<form')
        expect(markup).not.toContain('<input')
        expect(markup).not.toContain('<button')
    })
})
