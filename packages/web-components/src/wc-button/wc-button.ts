import { LitElement, css, html } from 'lit';

/**
 * A button web component.
 *
 * @element wc-button
 * @slot - Button label.
 */
export class WcButton extends LitElement {
  static properties = {
    /** Visual style of the button. */
    variant: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
    type: { type: String },
  };

  static styles = css`
    :host {
      display: inline-block;
    }

    .button {
      appearance: none;
      border: 1px solid transparent;
      border-radius: 6px;
      padding: 10px 20px;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
      font-size: 16px;
      font-weight: 600;
      line-height: 1.25;
      cursor: pointer;
      background: #0f62fe;
      color: #ffffff;
    }

    .button:hover {
      background: #0050e6;
    }

    .button:focus-visible {
      outline: 2px solid #0f62fe;
      outline-offset: 2px;
    }

    :host([variant='secondary']) .button {
      background: #ffffff;
      color: #0f62fe;
      border-color: #0f62fe;
    }

    :host([variant='secondary']) .button:hover {
      background: #edf5ff;
    }

    .button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;

  declare variant: 'primary' | 'secondary';
  declare disabled: boolean;
  declare type: 'button' | 'submit' | 'reset';

  constructor() {
    super();
    this.variant = 'primary';
    this.disabled = false;
    this.type = 'button';
  }

  render() {
    return html`<button class="button" part="button" type=${this.type} ?disabled=${this.disabled}>
      <slot></slot>
    </button>`;
  }
}

if (!customElements.get('wc-button')) {
  customElements.define('wc-button', WcButton);
}

declare global {
  interface HTMLElementTagNameMap {
    'wc-button': WcButton;
  }
}
