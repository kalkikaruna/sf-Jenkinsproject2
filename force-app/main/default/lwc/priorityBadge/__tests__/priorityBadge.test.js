import { createElement } from 'lwc';
import PriorityBadge from 'c/priorityBadge';

describe('c-priority-badge', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('defaults to Normal priority', () => {
        const element = createElement('c-priority-badge', {
            is: PriorityBadge
        });
        document.body.appendChild(element);

        const label = element.shadowRoot.querySelector('.priority-label');
        expect(label.textContent).toBe('Current Priority: Normal');
    });

    it('switches between High and Normal priority on button click', async () => {
        const element = createElement('c-priority-badge', {
            is: PriorityBadge
        });
        document.body.appendChild(element);

        const buttons = element.shadowRoot.querySelectorAll('lightning-button');
        buttons[0].click();
        await Promise.resolve();
        expect(element.shadowRoot.querySelector('.priority-label').textContent).toBe('Current Priority: High');

        buttons[1].click();
        await Promise.resolve();
        expect(element.shadowRoot.querySelector('.priority-label').textContent).toBe('Current Priority: Normal');
    });
});