import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import withAuth from '../utils/withAuth'
import { AuthContext } from '../contexts/AuthContext'
import { 
    Container, 
    Paper, 
    TextField, 
    Button, 
    Box, 
    Typography, 
    IconButton,
    Alert,
    CircularProgress
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import PersonIcon from '@mui/icons-material/Person'
import EmailIcon from '@mui/icons-material/Email'
import SecurityIcon from '@mui/icons-material/Security'

function ProfilePage() {
    const navigate = useNavigate();
    const { userData } = useContext(AuthContext);
    const [name, setName] = useState(userData?.name || '');
    const [email, setEmail] = useState(userData?.email || '');
    const [username, setUsername] = useState(userData?.username || '');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!name || !email) {
            setError('Name and email are required');
            return;
        }

        setLoading(true);
        // Here you would call an API to update profile
        setTimeout(() => {
            setSuccess('Profile updated successfully');
            setLoading(false);
        }, 1000);
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!currentPassword || !newPassword || !confirmPassword) {
            setError('All password fields are required');
            return;
        }

        if (newPassword.length < 6) {
            setError('New password must be at least 6 characters');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        // Here you would call an API to change password
        setTimeout(() => {
            setSuccess('Password changed successfully');
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            setLoading(false);
        }, 1000);
    };

    return (
        <div style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh', padding: '2rem 0' }}>
            <Container maxWidth="sm">
                <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <IconButton onClick={() => navigate('/home')}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>User Profile</Typography>
                </Box>

                <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                    {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

                    {/* Profile Section */}
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <PersonIcon /> Profile Information
                        </Typography>

                        <form onSubmit={handleUpdateProfile}>
                            <TextField
                                fullWidth
                                label="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                margin="normal"
                                sx={{ mb: 2 }}
                            />
                            <TextField
                                fullWidth
                                label="Username"
                                value={username}
                                disabled
                                margin="normal"
                                helperText="Username cannot be changed"
                                sx={{ mb: 2 }}
                            />
                            <TextField
                                fullWidth
                                label="Email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                margin="normal"
                                sx={{ mb: 2 }}
                            />
                            <Button
                                variant="contained"
                                fullWidth
                                type="submit"
                                disabled={loading}
                                sx={{
                                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                    py: 1.5,
                                    fontWeight: 600,
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #764ba2, #667eea)',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)'
                                    }
                                }}
                            >
                                {loading ? <CircularProgress size={24} /> : 'Update Profile'}
                            </Button>
                        </form>
                    </Box>

                    {/* Password Section */}
                    <Box sx={{ borderTop: '1px solid #ddd', pt: 3 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <SecurityIcon /> Change Password
                        </Typography>

                        <form onSubmit={handleChangePassword}>
                            <TextField
                                fullWidth
                                label="Current Password"
                                type="password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                margin="normal"
                                sx={{ mb: 2 }}
                            />
                            <TextField
                                fullWidth
                                label="New Password"
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                margin="normal"
                                sx={{ mb: 2 }}
                            />
                            <TextField
                                fullWidth
                                label="Confirm Password"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                margin="normal"
                                sx={{ mb: 2 }}
                            />
                            <Button
                                variant="contained"
                                fullWidth
                                type="submit"
                                disabled={loading}
                                sx={{
                                    background: 'linear-gradient(135deg, #f093fb, #f5576c)',
                                    py: 1.5,
                                    fontWeight: 600,
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #f5576c, #f093fb)',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 6px 20px rgba(245, 87, 108, 0.4)'
                                    }
                                }}
                            >
                                {loading ? <CircularProgress size={24} /> : 'Change Password'}
                            </Button>
                        </form>
                    </Box>
                </Paper>
            </Container>
        </div>
    )
}

export default withAuth(ProfilePage)
