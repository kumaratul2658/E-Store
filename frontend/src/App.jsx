import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useAuth
} from '@clerk/react'

import PageLoader from './components/PageLoader';
import Layout from './components/Layout';
function App() {
  const { isLoaded } = useAuth();

  if (!isLoaded) {
    return <PageLoader />;
  }
  return (
    <Layout>
      <header>
        <Show when="signed-out">
          <SignInButton mode='model' />
          <SignUpButton mode='model' />
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
      <p className="text-lg">Hello, Atul Kumar!</p>
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Click Me</button>
    </Layout>
  )
}

export default App