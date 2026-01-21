import type { Meta, StoryObj } from '@storybook/react';
import { WatchCard } from './WatchCard';
import type { Watch } from '../../types/watch';

const sampleWatch: Watch = {
  id: 'omega-seamaster-300',
  title: 'Seamaster 300',
  brand: 'Omega',
  description: 'El legendario reloj de buceo que acompañó a James Bond.',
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

const meta: Meta<typeof WatchCard> = {
  title: 'Components/WatchCard',
  component: WatchCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: {
      action: 'clicked',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    watch: sampleWatch,
  },
};

export const OutOfStock: Story = {
  args: {
    watch: {
      ...sampleWatch,
      inStock: false,
    },
  },
};

export const HighEnd: Story = {
  args: {
    watch: {
      ...sampleWatch,
      id: 'patek-calatrava',
      title: 'Calatrava 5227G',
      brand: 'Patek Philippe',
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
  },
};

export const Chronograph: Story = {
  args: {
    watch: {
      ...sampleWatch,
      id: 'iwc-portugieser',
      title: 'Portugieser Chronograph',
      brand: 'IWC',
      price: 8350,
      category: 'chronograph',
      image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80',
    },
  },
};
