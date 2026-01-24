import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { LearningFeed } from '../features/dashboard/LearningFeed';
import { Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';

// Mock @ionic/react to prevent Stencil/Web Component initialization crashes
vi.mock('@ionic/react', () => ({
    IonIcon: () => null,
    IonButton: () => null,
    IonPage: ({ children }: any) => <div>{children}</div>,
    IonContent: ({ children }: any) => <div>{children}</div>,
    IonFab: () => null,
    IonFabButton: () => null,
}));

// Mock child components to avoid Ionic initialization issues in JSDOM
vi.mock('../../components/NeoCard', () => ({
    NeoCard: ({ children, onClick, className }: any) => (
        <div data-testid="neo-card" onClick={onClick} className={className}>
            {children}
        </div>
    )
}));

vi.mock('../../components/NeoButton', () => ({
    NeoButton: ({ children }: any) => <button>{children}</button>
}));

describe('LearningFeed Navigation', () => {
    it('navigates to /note-details when a card is clicked', () => {
        const history = createMemoryHistory();

        render(
            <Router history={history}>
                <LearningFeed />
            </Router>
        );

        // Find a card title to click. 
        // Based on the mock data in LearningFeed.tsx: "Quantum Physics"
        const cardTitle = screen.getByText('Quantum Physics');

        // Find the card container. The click handler is on the NeoCard.
        // We can find the closest card container or just click the title if it propagates.
        // Let's assume click propagates.
        fireEvent.click(cardTitle);

        expect(history.location.pathname).toBe('/note-details');
    });
});
