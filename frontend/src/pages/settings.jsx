import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import withAuth from '../utils/withAuth'
import { 
    Container, 
    Paper, 
    Box, 
    Typography, 
    IconButton,
    Switch,
    FormControlLabel,
    Button,
    Divider,
    Alert
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import VolumeUpIcon from '@mui/icons-material/VolumeUp'
import VisibilityIcon from '@mui/icons-material/Visibility'
import NotificationsIcon from '@mui/icons-material/Notifications'
import LanguageIcon from '@mui/icons-material/Language'

function SettingsPage() {
    const navigate = useNavigate();
    const [settings, setSettings] = useState({
        notifications: true,
        soundEnabled: true,
        autoVideoOn: false,
        autoAudioOn: true,
        darkMode: false,
    });
    const [saved, setSaved] = useState(false);

    const handleSettingChange = (key) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
        setSaved(false);
    };

    const handleSaveSettings = () => {
        localStorage.setItem('meetingSettings', JSON.stringify(settings));
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh', padding: '2rem 0' }}>
            <Container maxWidth="sm">
                <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <IconButton onClick={() => navigate('/home')}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>Settings</Typography>
                </Box>

                <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
                    {saved && <Alert severity="success" sx={{ mb: 2 }}>Settings saved successfully!</Alert>}

                    {/* Audio Settings */}
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <VolumeUpIcon /> Audio Settings
                        </Typography>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={settings.soundEnabled}
                                    onChange={() => handleSettingChange('soundEnabled')}
                                />
                            }
                            label="Enable Sound Effects"
                            sx={{ display: 'block', mb: 2 }}
                        />
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={settings.autoAudioOn}
                                    onChange={() => handleSettingChange('autoAudioOn')}
                                />
                            }
                            label="Auto Join with Audio On"
                            sx={{ display: 'block' }}
                        />
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    {/* Video Settings */}
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <VisibilityIcon /> Video Settings
                        </Typography>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={settings.autoVideoOn}
                                    onChange={() => handleSettingChange('autoVideoOn')}
                                />
                            }
                            label="Auto Join with Video On"
                            sx={{ display: 'block', mb: 2 }}
                        />
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    {/* Notification Settings */}
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <NotificationsIcon /> Notifications
                        </Typography>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={settings.notifications}
                                    onChange={() => handleSettingChange('notifications')}
                                />
                            }
                            label="Enable Notifications"
                            sx={{ display: 'block' }}
                        />
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    {/* Display Settings */}
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LanguageIcon /> Display
                        </Typography>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={settings.darkMode}
                                    onChange={() => handleSettingChange('darkMode')}
                                />
                            }
                            label="Dark Mode (Coming Soon)"
                            disabled
                            sx={{ display: 'block' }}
                        />
                    </Box>

                    <Button
                        variant="contained"
                        fullWidth
                        onClick={handleSaveSettings}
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
                        Save Settings
                    </Button>
                </Paper>
            </Container>
        </div>
    )
}

export default withAuth(SettingsPage)
