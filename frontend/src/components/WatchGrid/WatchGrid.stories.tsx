import type { Meta, StoryObj } from '@storybook/react';
import { WatchGrid } from './WatchGrid';
import type { Watch } from '../../types/watch';

const sampleWatches: Watch[] = [
  {
    id: 'omega-seamaster',
    title: 'Seamaster 300',
    brand: 'Omega',
    description: 'Reloj de buceo icónico.',
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80',
    price: 6200,
    category: 'diving',
    specs: {
      caseDiameter: 41,
      caseMaterial: 'Acero inoxidable',
      movement: 'automatic',
      waterResistance: 300,
      strapMaterial: 'Acero',
      powerReserve: 60,
    },
    inStock: true,
  },
  {
    id: 'rolex-submariner',
    title: 'Submariner Date',
    brand: 'Rolex',
    description: 'El reloj de buceo por excelencia.',
    image: 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800&q=80',
    price: 9150,
    category: 'diving',
    specs: {
      caseDiameter: 41,
      caseMaterial: 'Oystersteel',
      movement: 'automatic',
      waterResistance: 300,
      strapMaterial: 'Brazalete Oyster',
      powerReserve: 70,
    },
    inStock: true,
  },
  {
    id: 'patek-calatrava',
    title: 'Calatrava 5227G',
    brand: 'Patek Philippe',
    description: 'La quintaesencia del reloj de vestir.',
    image: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80',
    price: 32500,
    category: 'dress',
    specs: {
      caseDiameter: 39,
      caseMaterial: 'Oro blanco 18k',
      movement: 'automatic',
      waterResistance: 30,
      strapMaterial: 'Piel de cocodrilo',
      powerReserve: 45,
    },
    inStock: false,
  },
];

const meta: Meta<typeof WatchGrid> = {
  title: 'Components/WatchGrid',
  component: WatchGrid,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onWatchClick: {
      action: 'watch clicked',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    watches: sampleWatches,
  },
};

export const Loading: Story = {
  args: {
    watches: [],
    loading: true,
  },
};

export const Error: Story = {
  args: {
    watches: [],
    error: 'Error al conectar con el servidor. Por favor, intente más tarde.',
  },
};

export const Empty: Story = {
  args: {
    watches: [],
  },
};

export const SingleWatch: Story = {
  args: {
    watches: [sampleWatches[0]],
  },
};
