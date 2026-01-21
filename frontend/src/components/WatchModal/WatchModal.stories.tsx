import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { WatchModal } from './WatchModal';
import type { Watch } from '../../types/watch';

const sampleWatch: Watch = {
  id: 'omega-seamaster-300',
  title: 'Seamaster 300',
  brand: 'Omega',
  description: 'El legendario reloj de buceo que acompañó a James Bond. Con su bisel de cerámica y cristal de zafiro abombado, combina elegancia clásica con tecnología de vanguardia. El calibre Master Co-Axial 8400 ofrece resistencia magnética hasta 15,000 gauss.',
  image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80',
  price: 6200,
  category: 'diving',
  specs: {
    caseDiameter: 41,
    caseMaterial: 'Acero inoxidable 316L',
    movement: 'automatic',
    waterResistance: 300,
    strapMaterial: 'Acero con cierre plegable',
    powerReserve: 60,
  },
  inStock: true,
  releaseDate: '2024-03-15',
};

const meta: Meta<typeof WatchModal> = {
  title: 'Components/WatchModal',
  component: WatchModal,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    onClose: {
      action: 'closed',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    watch: sampleWatch,
    isOpen: true,
  },
};

export const OutOfStock: Story = {
  args: {
    watch: {
      ...sampleWatch,
      inStock: false,
    },
    isOpen: true,
  },
};

export const HighEndWatch: Story = {
  args: {
    watch: {
      ...sampleWatch,
      id: 'patek-calatrava',
      title: 'Calatrava 5227G',
      brand: 'Patek Philippe',
      description: 'La quintaesencia del reloj de vestir. Con su caja de oro blanco y esfera lacada en negro, el Calatrava representa la elegancia atemporal. El fondo de zafiro revela el exquisito calibre 324 S C con acabados Côtes de Genève.',
      price: 32500,
      category: 'dress',
      image: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80',
      specs: {
        caseDiameter: 39,
        caseMaterial: 'Oro blanco 18k',
        movement: 'automatic',
        waterResistance: 30,
        strapMaterial: 'Piel de cocodrilo',
        powerReserve: 45,
      },
    },
    isOpen: true,
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <div style={{ padding: '2rem' }}>
        <button
          onClick={() => setIsOpen(true)}
          style={{
            padding: '1rem 2rem',
            background: '#c9a962',
            color: '#0d0d0f',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Abrir Modal
        </button>
        <WatchModal
          watch={sampleWatch}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        />
      </div>
    );
  },
};
