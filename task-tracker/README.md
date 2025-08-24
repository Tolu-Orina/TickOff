# TickOff - Personal Task Tracker

A modern, responsive task tracker built with Next.js 15, Tailwind CSS, shadcn/ui, and Framer Motion.

## 🚀 Features

- **Modern UI**: Built with Next.js 15, React 18, and Tailwind CSS
- **Beautiful Components**: shadcn/ui components with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **AWS Integration**: Ready for AWS Amplify, AppSync, and Cognito
- **TypeScript**: Full type safety throughout the application

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3.4
- **Components**: shadcn/ui
- **Animations**: Framer Motion
- **Backend**: AWS Amplify v6, AppSync, DynamoDB
- **Authentication**: AWS Cognito
- **Node.js**: Version 20+ (required for deployment)

## 📋 Prerequisites

- **Node.js**: Version 20.0.0 or higher
- **npm**: Version 9.0.0 or higher
- **AWS Account**: For Amplify, AppSync, and DynamoDB

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd task-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure AWS Amplify**
   - Update `src/lib/aws-exports.ts` with your AWS resource details
   - Replace placeholder values with your actual AppSync and Cognito configurations

4. **Generate GraphQL operations** (on another machine with Amplify CLI)
   ```bash
   amplify codegen
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

### AWS Amplify Console

1. **Push to Git Repository**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Amplify Console**
   - Go to AWS Amplify Console
   - Connect your Git repository
   - The `amplify.yml` file will automatically configure the build

3. **Deploy**
   - Amplify will automatically build and deploy using Node.js 20
   - No additional configuration needed

### Manual Deployment

If you need to deploy manually:
```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
task-tracker/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── dashboard/          # Dashboard page
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page
│   ├── components/
│   │   ├── tasks/              # Task-related components
│   │   │   └── TaskCard.tsx    # Individual task card
│   │   └── ui/                 # shadcn/ui components
│   └── lib/
│       ├── api/                # API services
│       │   └── tasks.ts        # Task API operations
│       ├── aws-exports.ts      # AWS Amplify configuration
│       └── utils.ts            # Utility functions
├── public/                     # Static assets
└── package.json               # Dependencies and scripts
```

## 🔧 Configuration

### AWS Amplify Setup

1. **AppSync Configuration**
   ```typescript
   aws_appsync_graphqlEndpoint: 'https://<your-api-id>.appsync-api.<region>.amazonaws.com/graphql'
   aws_appsync_region: '<your-region>'
   aws_appsync_authenticationType: 'API_KEY'
   aws_appsync_apiKey: '<your-api-key>'
   ```

2. **Cognito Configuration** (optional)
   ```typescript
   aws_cognito_region: '<your-region>'
   aws_user_pools_id: '<your-user-pool-id>'
   aws_user_pools_web_client_id: '<your-client-id>'
   ```

### Environment Variables

Create a `.env.local` file for local development:
```env
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_APPSYNC_ENDPOINT=your-appsync-endpoint
NEXT_PUBLIC_APPSYNC_API_KEY=your-api-key
```

## 🎨 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Pages

- **Home** (`/`) - Landing page with project introduction
- **Dashboard** (`/dashboard`) - Main task management interface

## 🔄 Next Steps

1. **Set up AWS Resources**
   - Create AppSync API with GraphQL schema
   - Set up DynamoDB table
   - Configure Cognito User Pool (if needed)

2. **Generate GraphQL Operations**
   - Use Amplify CLI to generate TypeScript operations
   - Update API service with generated operations

3. **Add Authentication**
   - Implement user registration/login
   - Add protected routes
   - Integrate with Cognito

4. **Enhance Features**
   - Add task creation/editing modals
   - Implement drag & drop functionality
   - Add filtering and search
   - Real-time updates with subscriptions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the repository or contact the development team.
