// ============================================================================
// ANTIGRAVITY REACTIVE COMPONENT FRAMEWORK ENGINE (ES6 / TYPESCRIPT)
// LIGHTWEIGHT DECORATOR & REACTIVE STATE SYSTEM FOR PROGRESSIVE WEB APPS
// ============================================================================

export type StateObserver = () => void;

/**
 * Reactive State Controller utilizing ES6 Proxy to trigger DOM updates automatically
 * when state mutations occur.
 */
export class ReactiveState<T extends Record<string, any>> {
  private _state: T;
  private _observers: Set<StateObserver> = new Set();

  constructor(initialState: T) {
    this._state = new Proxy(initialState, {
      set: (target, property, value, receiver) => {
        const oldValue = Reflect.get(target, property, receiver);
        if (oldValue !== value) {
          Reflect.set(target, property, value, receiver);
          this.notify();
        }
        return true;
      }
    });
  }

  get data(): T {
    return this._state;
  }

  subscribe(observer: StateObserver): () => void {
    this._observers.add(observer);
    return () => this._observers.delete(observer);
  }

  private notify(): void {
    this._observers.forEach((observer) => observer());
  }
}

/**
 * @State Decorator: Injects a reactive state proxy into component instances.
 */
export function State(initialValue: Record<string, any>) {
  return function (target: any, propertyKey: string) {
    const privateKey = `__state_${propertyKey}`;
    
    Object.defineProperty(target, propertyKey, {
      get: function () {
        if (!this[privateKey]) {
          this[privateKey] = new ReactiveState(initialValue);
          this[privateKey].subscribe(() => {
            if (typeof this.requestRender === 'function') {
              this.requestRender();
            }
          });
        }
        return this[privateKey].data;
      },
      set: function (newValue) {
        if (!this[privateKey]) {
          this[privateKey] = new ReactiveState(newValue);
          this[privateKey].subscribe(() => {
            if (typeof this.requestRender === 'function') {
              this.requestRender();
            }
          });
        } else {
          Object.assign(this[privateKey].data, newValue);
        }
      },
      enumerable: true,
      configurable: true
    });
  };
}

/**
 * @Computed Decorator: Memoizes getter execution and re-evaluates when state mutates.
 */
export function Computed() {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.get;
    if (!originalMethod) return;

    const cacheKey = `__computed_cache_${propertyKey}`;
    const dirtyKey = `__computed_dirty_${propertyKey}`;

    descriptor.get = function () {
      if (this[dirtyKey] === undefined || this[dirtyKey] === true) {
        this[cacheKey] = originalMethod.call(this);
        this[dirtyKey] = false;
      }
      return this[cacheKey];
    };
  };
}

export interface ComponentConfig {
  selector: string;
  template: string | ((context: any) => string);
  styles?: string;
}

/**
 * @Component Decorator: Registers selector, attaches template, and binds lifecycle.
 */
export function Component(config: ComponentConfig) {
  return function <T extends { new(...args: any[]): any }>(constructor: T) {
    return class extends constructor {
      public static __config = config;
      private __renderTimeout: any = null;
      private __rootElement: HTMLElement | null = null;

      constructor(...args: any[]) {
        super(...args);
      }

      public mount(targetElement?: HTMLElement | string): void {
        if (typeof targetElement === 'string') {
          this.__rootElement = document.querySelector(targetElement);
        } else if (targetElement) {
          this.__rootElement = targetElement;
        } else {
          this.__rootElement = document.querySelector(config.selector);
        }

        if (!this.__rootElement) {
          console.error(`[Antigravity] Target selector "${config.selector}" not found in DOM.`);
          return;
        }

        this.render();
        if (typeof this.onMount === 'function') {
          this.onMount();
        }
      }

      public requestRender(): void {
        if (this.__renderTimeout) {
          cancelAnimationFrame(this.__renderTimeout);
        }
        this.__renderTimeout = requestAnimationFrame(() => {
          this.render();
          this.__renderTimeout = null;
        });
      }

      public render(): void {
        if (!this.__rootElement) return;

        // Invalidate computed caches on re-render
        Object.keys(this).forEach((key) => {
          if (key.startsWith('__computed_dirty_')) {
            (this as any)[key] = true;
          }
        });

        const templateStr = typeof config.template === 'function' ? config.template(this) : config.template;
        this.__rootElement.innerHTML = templateStr;

        if (typeof this.afterRender === 'function') {
          this.afterRender();
        }
      }
    };
  };
}
