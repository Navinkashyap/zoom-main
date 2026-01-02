import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import "../App.css";
import { Button, IconButton, TextField, Menu, MenuItem, Avatar, Tooltip } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContext } from '../contexts/AuthContext';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';

function HomeComponent() {

    let navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");
    const [anchorEl, setAnchorEl] = useState(null);
    const {addToUserHistory, userData} = useContext(AuthContext);
    
    let handleJoinVideoCall = async () => {
        if (meetingCode.trim()) {
            await addToUserHistory(meetingCode)
            navigate(`/${meetingCode}`)
        }
    }

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    return (
        <>

            <div className="navBar">

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <h2>🎥 Zoom Clone</h2>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                    <Tooltip title="Meeting History">
                        <IconButton 
                            onClick={() => navigate("/history")}
                            sx={{ color: 'white', '&:hover': { background: 'rgba(255,255,255,0.2)' } }}
                        >
                            <RestoreIcon />
                        </IconButton>
                    </Tooltip>

                    <Tooltip title={userData?.name || "Profile"}>
                        <IconButton 
                            onClick={handleMenuOpen}
                            sx={{ 
                                color: 'white',
                                '&:hover': { background: 'rgba(255,255,255,0.2)' }
                            }}
                        >
                            <Avatar 
                                sx={{ 
                                    width: 36, 
                                    height: 36,
                                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                    cursor: 'pointer',
                                    fontWeight: 700
                                }}
                            >
                                {(userData?.name || 'U')[0].toUpperCase()}
                            </Avatar>
                        </IconButton>
                    </Tooltip>

                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleMenuClose}
                        sx={{ '& .MuiPaper-root': { borderRadius: 2, minWidth: 200 } }}
                    >
                        <MenuItem disabled sx={{ fontWeight: 600 }}>
                            {userData?.name || 'User'}
                        </MenuItem>
                        <MenuItem onClick={() => { navigate("/profile"); handleMenuClose(); }}>
                            <PersonIcon sx={{ mr: 1, fontSize: '1.2rem' }} /> Profile
                        </MenuItem>
                        <MenuItem onClick={() => { navigate("/settings"); handleMenuClose(); }}>
                            <SettingsIcon sx={{ mr: 1, fontSize: '1.2rem' }} /> Settings
                        </MenuItem>
                        <MenuItem onClick={() => {
                            localStorage.removeItem("token")
                            navigate("/auth")
                            handleMenuClose();
                        }}>
                            <LogoutIcon sx={{ mr: 1, fontSize: '1.2rem' }} /> Logout
                        </MenuItem>
                    </Menu>
                </div>

            </div>


            <div className="meetContainer">
                <div className="leftPanel">
                    <div>
                        <h2>Start or Join a Meeting</h2>
                        <p style={{ color: '#666', marginBottom: '2rem', fontSize: '1.1rem' }}>Enter a meeting code to join an existing session</p>

                        <div style={{ display: 'flex', gap: "15px", flexDirection: 'column' }}>

                            <TextField 
                                onChange={e => setMeetingCode(e.target.value)} 
                                id="outlined-basic" 
                                label="Meeting Code" 
                                variant="outlined" 
                                fullWidth
                                value={meetingCode}
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter') handleJoinVideoCall()
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        '&:hover fieldset': {
                                            borderColor: '#667eea',
                                        },
                                    },
                                }}
                            />
                            <Button 
                                onClick={handleJoinVideoCall} 
                                variant='contained'
                                size="large"
                                sx={{
                                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                    padding: '12px',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #764ba2, #667eea)',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)'
                                    },
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                Join Meeting →
                            </Button>

                        </div>
                    </div>
                </div>
                <div className='rightPanel'>
                    <img src='/logo3.png' alt="Meeting illustration" />
                </div>
            </div>
        </>
    )
}


export default withAuth(HomeComponent)