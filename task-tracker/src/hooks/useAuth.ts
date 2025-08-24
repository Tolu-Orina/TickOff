import { useState, useEffect, useRef } from 'react';
import { signUp, signIn, signOut, getCurrentUser, confirmSignUp, resetPassword, confirmResetPassword } from 'aws-amplify/auth';
import { Amplify } from 'aws-amplify';

interface AuthState {
  user: any;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });
  
  const [mounted, setMounted] = useState(false);
  const retryCount = useRef(0);
  const maxRetries = 3;

  // Handle hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Add a small delay to ensure Amplify is configured
    const timer = setTimeout(() => {
      checkAuthState();
    }, 200);

    // Add a timeout to prevent infinite loading
    const timeoutTimer = setTimeout(() => {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: 'Authentication check timed out'
      }));
    }, 10000); // 10 second timeout

    return () => {
      clearTimeout(timer);
      clearTimeout(timeoutTimer);
    };
  }, [mounted]);

  const checkAuthState = async () => {
    try {
      // Check if Amplify is configured
      let config;
      try {
        config = Amplify.getConfig();
      } catch (error) {
        console.log('Amplify not yet configured, retrying...');
        if (retryCount.current < maxRetries) {
          retryCount.current++;
          // Retry after a longer delay
          setTimeout(checkAuthState, 500); // Reduced from 1000ms to 500ms
          return;
        } else {
          console.error('Max retries reached, Amplify not configured');
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: 'Amplify not configured',
          });
          return;
        }
      }

      if (!config.Auth) {
        console.log('Amplify Auth not configured, retrying...');
        if (retryCount.current < maxRetries) {
          retryCount.current++;
          // Retry after a longer delay
          setTimeout(checkAuthState, 500); // Reduced from 1000ms to 500ms
          return;
        } else {
          console.error('Max retries reached, Auth not configured');
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: 'Auth not configured',
          });
          return;
        }
      }

      // Try to get current user - this will throw if not authenticated
      try {
        const user = await getCurrentUser();
        
        // Fetch user attributes if they're not available
        let userWithAttributes = user;
        try {
          // Try to fetch user attributes using fetchUserAttributes
          const { fetchUserAttributes } = await import('aws-amplify/auth');
          const attributes = await fetchUserAttributes();
          userWithAttributes = {
            ...user,
            attributes
          } as any; // Type assertion for now
        } catch (attrError) {
          console.log('Could not fetch user attributes:', attrError);
          // Use user as is if we can't fetch attributes
          userWithAttributes = user;
        }
        
        setAuthState({
          user: userWithAttributes,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } catch (authError: any) {
        // Check if this is a "not authenticated" error (which is normal)
        if (authError.name === 'UserUnAuthenticatedException' || 
            authError.message?.includes('User needs to be authenticated')) {
          // This is normal - user is not signed in
          console.log('User not authenticated - this is normal');
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        } else {
          // This is an actual error
          console.error('Auth check error:', authError);
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: authError.message || 'Authentication error',
          });
        }
      }
    } catch (error: any) {
      console.error('Unexpected error in checkAuthState:', error);
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: error.message || 'Unexpected error',
      });
    }
  };

  const signUpUser = async (email: string, password: string) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      
      console.log('Signing up with:', { email, password: '***' });
      
      await signUp({
        username: email,
        password,
        options: {
          userAttributes: {
            email,
          },
        },
      });

      console.log('Signup successful');
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: true };
    } catch (error: any) {
      console.error('Signup error:', error);
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: error.message 
      }));
      return { success: false, error: error.message };
    }
  };

  const confirmSignUpUser = async (email: string, code: string) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      
      await confirmSignUp({
        username: email,
        confirmationCode: code,
      });
      
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: true };
    } catch (error: any) {
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: error.message 
      }));
      return { success: false, error: error.message };
    }
  };

  const signInUser = async (email: string, password: string) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      
      const { isSignedIn, nextStep } = await signIn({
        username: email,
        password,
      });
      
      if (isSignedIn) {
        try {
          const user = await getCurrentUser();
          
          // Fetch user attributes
          let userWithAttributes = user;
          try {
            const { fetchUserAttributes } = await import('aws-amplify/auth');
            const attributes = await fetchUserAttributes();
            userWithAttributes = {
              ...user,
              attributes
            } as any;
          } catch (attrError) {
            console.log('Could not fetch user attributes after sign in:', attrError);
            userWithAttributes = user;
          }
          
          setAuthState({
            user: userWithAttributes,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (userError: any) {
          console.error('Error getting user after sign in:', userError);
          // Even if we can't get the user, we know they're signed in
          setAuthState({
            user: null,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        }
      } else {
        // Handle multi-step authentication if needed
        console.log('Sign in requires additional steps:', nextStep);
        setAuthState(prev => ({ 
          ...prev, 
          isLoading: false,
          error: 'Additional authentication steps required'
        }));
      }
      
      return { success: isSignedIn };
    } catch (error: any) {
      console.error('Sign in error:', error);
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: error.message 
      }));
      return { success: false, error: error.message };
    }
  };

  const signOutUser = async () => {
    try {
      await signOut();
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      setAuthState(prev => ({ 
        ...prev, 
        error: error.message 
      }));
    }
  };

  const forgotPasswordUser = async (email: string) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      
      await resetPassword({ username: email });
      
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: true };
    } catch (error: any) {
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: error.message 
      }));
      return { success: false, error: error.message };
    }
  };

  const resetPasswordUser = async (email: string, code: string, newPassword: string) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      
      await confirmResetPassword({
        username: email,
        confirmationCode: code,
        newPassword,
      });
      
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: true };
    } catch (error: any) {
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: error.message 
      }));
      return { success: false, error: error.message };
    }
  };

  const resendConfirmationCodeUser = async (email: string) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      
      await signUp({
        username: email,
        password: '', // This will trigger resend without creating a new account
        options: {
          userAttributes: {
            email,
          },
        },
      });
      
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: true };
    } catch (error: any) {
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: error.message 
      }));
      return { success: false, error: error.message };
    }
  };

  return {
    ...authState,
    signUp: signUpUser,
    confirmSignUp: confirmSignUpUser,
    signIn: signInUser,
    signOut: signOutUser,
    forgotPassword: forgotPasswordUser,
    resetPassword: resetPasswordUser,
    resendConfirmationCode: resendConfirmationCodeUser,
  };
}
