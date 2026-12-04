import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TechArsenal } from '../skills/TechArsenal';
import { FeaturedProjects } from '../projects/FeaturedProjects';
import { ContactForm } from '../contact/ContactForm';
import { ErrorBoundary } from '../common/ErrorBoundary';

describe('TechArsenal', () => {
  it('filters skills by search query and shows reset empty state when unmatched', () => {
    render(<TechArsenal />);

    const searchInput = screen.getByLabelText('Filter skills');
    fireEvent.change(searchInput, { target: { value: 'React' } });
    expect(screen.getByText('ReactJS')).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'NonExistentTechXYZ' } });
    expect(screen.getByText('No matching technologies found')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset Filters' }));
    expect(screen.getByText('ReactJS')).toBeInTheDocument();
  });
});

describe('FeaturedProjects', () => {
  it('filters project cards by category tab', () => {
    render(<FeaturedProjects />);

    expect(screen.getByText('Startup Project Management System')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Systems / C++' }));

    expect(screen.getByText('AI Interview Preparation Chatbot')).toBeInTheDocument();
    expect(screen.queryByText('Startup Project Management System')).not.toBeInTheDocument();
  });
});

describe('ContactForm', () => {
  it('validates empty fields and provides mailto fallback when endpoint is unset', () => {
    render(<ContactForm />);

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'recruiter@company.com' } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'We would like to schedule an engineering interview.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByRole('link', { name: /open in email client/i })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:saiprasadreddy2137@gmail.com')
    );
  });
});

describe('ErrorBoundary', () => {
  it('catches rendering errors and displays fallback UI', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    function Bomb(): never {
      throw new Error('Test render failure');
    }

    render(
      <ErrorBoundary fallbackTitle="Section Crashed">
        <Bomb />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Section Crashed')).toBeInTheDocument();
    expect(screen.getByText('Test render failure')).toBeInTheDocument();
    consoleSpy.mockRestore();
  });
});
