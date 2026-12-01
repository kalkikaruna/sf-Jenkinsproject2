import { LightningElement } from 'lwc';

export default class PriorityBadge extends LightningElement {
    priority = 'Normal';

    handleHigh() {
        this.priority = 'High';
    }

    handleNormal() {
        this.priority = 'Normal';
    }
}