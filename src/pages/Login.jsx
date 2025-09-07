import { useState } from 'react';
import { Container, Paper, Typography, TextField, Button, Box, Stack, Avatar, IconButton } from '@mui/material';
import { CameraAlt as CameraAltIcon } from '@mui/icons-material';
import { AuthBackground, VisuallyHiddenInput } from '../components/styles/StyledComponents';
import * as Yup from 'yup';

// Yup validation schemas
const loginSchema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required'),
  password: Yup.string()
    .required('Password is required')
});
const signUpSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'Name must be atleast 3 characters')
    .max(20, 'Name cannot exceed 20 characters')
    .matches(/^[A-Za-z]+$/, 'Name should only contain alphabets')
    .required('Name is required'),
  username: Yup.string()
    .min(3, 'Username should be atleast 3 characters long')
    .max(15, 'Username cannot exceed 15 characters')
    .required('Username is required'),
  bio: Yup.string()
    .min(1, 'Bio should not be empty')
    .max(500, 'Bio cannot exceed 500 characters')
    .required('Bio is required'),
  password: Yup.string()
    .min(6, 'Password must be atleast 6 characters')
    .max(30, 'Password cannot exceed 30 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).+$/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    )
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Password and confirmPassword must match')
    .required('Confirm password is required')
});

const Login = () => {

  const [isLogin, setIsLogin] = useState(true);
  const [profileImage, setprofileImage] = useState(null);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const toggleLogin = () => setIsLogin(!isLogin);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginSchema.validate({ username, password }, { abortEarly: false });
      console.log('Login successfull');
    } catch (error) {
      const formattedErrors = {};
      error.inner.forEach((err) => {
        formattedErrors[err.path] = err.message;
      });
      setErrors(formattedErrors);
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      console.log('Password:',password);
      console.log('ConfirmPassword:',confirmPassword);

      await signUpSchema.validate(
        { name, username, bio, password, confirmPassword },
        { abortEarly: false }
      );
      console.log('SignUp successfull');
    } catch (error) {
      const formattedErrors = {};
      error.inner.forEach((err) => {
        formattedErrors[err.path] = err.message;
      });
      setErrors(formattedErrors);
    }
  }

  const handleImageChange = (e) => { 
    const file = e.target.files[0];
    if (file) {
      setprofileImage(URL.createObjectURL(file));
    }
  }

  return (
    <AuthBackground>
      <Container
        component='main'
        maxWidth='xs'
        sx={{
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          {isLogin ? (
            <>
              <Typography variant='h5'>Login</Typography>

              <Box
                component='form'
                onSubmit={handleLogin}
              >
                <TextField
                  required
                  fullWidth
                  label='Username'
                  margin='normal'
                  variant='outlined'
                  value={username}
                  onChange={(e) => setUsername(e.target.value.replace(/^\s+/, ''))}
                  error={!!errors.username}
                  helperText={errors.username}
                />

                <TextField
                  required
                  fullWidth
                  label='Password'
                  margin='normal'
                  type='password'
                  variant='outlined'
                  value={password}
                  onChange={(e) => setPassword(e.target.value.trim())}
                  error={!!errors.password}
                  helperText={errors.password}
                />

                <Button
                  fullWidth
                  variant='contained'
                  color='primary'
                  type='submit'
                  sx={{ my: '1rem' }}
                >
                  Login
                </Button>

                <Typography textAlign='center'>
                  OR
                </Typography>

                <Button
                  fullWidth
                  variant='text'
                  onClick={toggleLogin}
                >
                  Sign Up Instead
                </Button>
              </Box>
            </>
          ) : (
            <>
              <Typography variant='h5'>Sign Up</Typography>

              <Box
                component='form'
                onSubmit={handleSignup}
              >
                <Stack position='relative' width='10rem' margin='auto'>
                  <Avatar
                    src={profileImage}
                    sx={{
                      width: '10rem',
                      height: '10rem',
                      objectFit: 'contain'
                    }}
                  />
                  <IconButton
                    component='label'
                    sx={{
                      position: 'absolute',
                      bottom: '0',
                      right: '0',
                      color: 'white',
                      bgcolor: 'rgba(0,0,0,0.5)',
                      ':hover': { bgcolor: 'rgba(0,0,0,0.7)' }
                    }}
                  >
                    <>
                      <CameraAltIcon />
                      <VisuallyHiddenInput type='file' accept='image/' onChange={handleImageChange}/>
                    </>
                  </IconButton>
                </Stack>

                <TextField
                  required
                  fullWidth
                  label='Name'
                  margin='normal'
                  variant='outlined'
                  value={name}
                  onChange={(e) => setName(e.target.value.replace(/^\s+/, ''))}
                  error={!!errors.name}
                  helperText={errors.name}
                />

                <TextField
                  required
                  fullWidth
                  label='Username'
                  margin='normal'
                  variant='outlined'
                  value={username}
                  onChange={(e) => setUsername(e.target.value.trim())}
                  error={!!errors.username}
                  helperText={errors.username}
                />

                <TextField
                  required
                  fullWidth
                  label='Bio'
                  margin='normal'
                  variant='outlined'
                  value={bio}
                  onChange={(e) => setBio(e.target.value.replace(/^\s+/, ''))}
                  error={!!errors.bio}
                  helperText={errors.bio}
                />

                <TextField
                  required
                  fullWidth
                  label='Password'
                  margin='normal'
                  type='password'
                  variant='outlined'
                  value={password}
                  onChange={(e) => setPassword(e.target.value.trim())}
                  error={!!errors.password}
                  helperText={errors.password}
                />

                <TextField
                  required
                  fullWidth
                  label='Confirm Password'
                  margin='normal'
                  type='password'
                  variant='outlined'
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value.trim())}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                />

                <Button
                  fullWidth
                  variant='contained'
                  color='primary'
                  type='submit'
                  sx={{ my: '1rem' }}
                >
                  Sign Up
                </Button>

                <Typography textAlign='center'>
                  OR
                </Typography>

                <Button
                  fullWidth
                  variant='text'
                  onClick={toggleLogin}
                >
                  Log in Instead
                </Button>
              </Box>
            </>
          )}

        </Paper>
      </Container>
    </AuthBackground>
  )
}

export default Login;
