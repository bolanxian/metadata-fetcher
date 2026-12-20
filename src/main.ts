
import '@/meta-fetch/mod'
import { type ComponentPublicInstance, createApp, createSSRApp } from 'vue'
import { Message } from 'view-ui-plus'
import { defineProperty, assign } from 'bind:Object'
import { isClient } from '@/env'
import { config } from '@/config'
import { init, waitVisible } from '@/init'
import App, { type Store } from '@/components/app.vue'
import { ready as readyTemporal } from '@/utils/temporal'
const tagName = 'metadata-fetcher'
declare global {
  interface HTMLElementTagNameMap {
    [tagName]: MetadataFetcher
  }
}

await Promise.all(isClient
  ? [waitVisible(), init(), readyTemporal]
  : [init(), readyTemporal]
)

export class MetadataFetcher extends HTMLElement {
  static {
    customElements.define(tagName, this)
    defineProperty(window, 'vm', {
      get() {
        const el = document.getElementsByTagName(tagName)[0]
        return el != null ? el.#vm : null
      }
    })
  }
  #vm: ComponentPublicInstance = null!
  get _vm() { return this.#vm }
  constructor() {
    super()
    let store: Store | undefined
    if (isClient) {
      try {
        store = JSON.parse(this.getAttribute('data-store')!)
        this.removeAttribute('data-store')
        assign(config, store!.config)
      } catch (error) {
        reportError(error)
      }
    }
    const create = isClient && this.children.length > 0 ? createSSRApp : createApp
    const app = create(App, { store })
    app.config.errorHandler = (err, instance, info) => {
      Message['error']('发生错误')
      reportError(err)
    }
    this.#vm = app.mount(this)
  }
}
