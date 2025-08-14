# Sales Dashboard

A modern, responsive sales dashboard built with Next.js 15, TypeScript, and Tailwind CSS, following atomic design principles. This application provides comprehensive sales analytics with interactive charts and filtering capabilities.

## 🚀 Features

- **Atomic Design Architecture**: Organized component structure following atomic design principles
- **Interactive Charts**: Multiple chart types (Bar, Line, Pie) using Recharts
- **Year-based Data**: Sales data for 2022, 2023, and 2024
- **Custom Filtering**: Set sales thresholds to filter data
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **TypeScript**: Full type safety throughout the application
- **Mock Data**: Realistic sales data based on Kaggle datasets

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── dashboard/         # Dashboard page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page (redirects to dashboard)
├── components/            # Atomic Design Components
│   ├── atoms/            # Basic building blocks
│   │   ├── Button.tsx    # Reusable button component
│   │   ├── Card.tsx      # Card container component
│   │   └── Input.tsx     # Input field component
│   ├── molecules/        # Simple combinations of atoms
│   │   ├── ChartSelector.tsx  # Chart type selector
│   │   └── FilterInput.tsx    # Sales threshold filter
│   ├── organisms/        # Complex UI components
│   │   ├── SalesChart.tsx     # Interactive charts
│   │   └── SalesSummary.tsx   # Sales statistics cards
│   └── templates/        # Page-level components
│       └── DashboardLayout.tsx # Main dashboard layout
├── data/                 # Data management
│   └── mockData.ts       # Mock sales data
└── types/               # TypeScript type definitions
    └── sales.ts         # Sales-related types
```

## 🛠️ Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Chart library for React
- **Lucide React**: Icon library
- **ESLint**: Code linting

## 📊 Data Structure

The application uses mock sales data with the following structure:

```typescript
interface SalesData {
  id: string;
  month: string;
  year: number;
  sales: number;
  revenue: number;
  profit: number;
  category: string;
}

interface YearlySales {
  year: number;
  totalSales: number;
  totalRevenue: number;
  totalProfit: number;
  monthlyData: SalesData[];
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd sales-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### Dashboard Features

1. **Year Selection**: Click on year buttons (2022, 2023, 2024) to view data for different years
2. **Chart Types**: Switch between Bar, Line, and Pie charts using the chart selector
3. **Sales Filter**: Set a minimum sales threshold to filter the data
4. **Responsive Design**: The dashboard adapts to different screen sizes

### Component Architecture

The application follows atomic design principles:

- **Atoms**: Basic UI components (Button, Input, Card)
- **Molecules**: Simple combinations (ChartSelector, FilterInput)
- **Organisms**: Complex components (SalesChart, SalesSummary)
- **Templates**: Page layouts (DashboardLayout)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Adding New Chart Types

1. Update the `ChartType` interface in `src/types/sales.ts`
2. Add new chart type to `ChartSelector` component
3. Implement chart rendering in `SalesChart` component

### Modifying Data

1. Update mock data in `src/data/mockData.ts`
2. Add new years or modify existing data structure
3. Update types if necessary

### Styling

The application uses Tailwind CSS. Customize styles by:
1. Modifying Tailwind classes in components
2. Adding custom CSS in `src/app/globals.css`
3. Extending Tailwind config if needed

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Recharts](https://recharts.org/) for the chart library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icons
- Kaggle datasets for inspiration on sales data structure

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.
