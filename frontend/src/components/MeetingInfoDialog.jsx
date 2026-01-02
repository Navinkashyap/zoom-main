import React, { useState, useEffect } from 'react'
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
    Typography,
    IconButton,
    Tooltip,
    Alert,
    Copy as CopyIcon
} from '@mui/material'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

export default function MeetingInfoDialog({ open, onClose, meetingCode }) {
    const [copied, setCopied] = useState(false);
    const meetingLink = `${window.location.origin}/${meetingCode}`;

    const handleCopyLink = () => {
        navigator.clipboard.writeText(meetingLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleCopyCode = () => {
        navigator.clipboard.writeText(meetingCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 700, fontSize: '1.5rem' }}>
                📋 Meeting Information
            </DialogTitle>
            <DialogContent>
                <Box sx={{ mt: 2 }}>
                    <Alert severity="info" sx={{ mb: 2 }}>
                        Share this information with others to invite them to your meeting
                    </Alert>

                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Meeting Code
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                        <TextField
                            fullWidth
                            value={meetingCode}
                            disabled
                            size="small"
                            sx={{ 
                                '& .MuiInputBase-input': {
                                    fontWeight: 600,
                                    fontSize: '1.1rem',
                                    letterSpacing: '2px'
                                }
                            }}
                        />
                        <Tooltip title={copied ? "Copied!" : "Copy"}>
                            <IconButton 
                                onClick={handleCopyCode}
                                sx={{
                                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                    color: 'white',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #764ba2, #667eea)'
                                    }
                                }}
                            >
                                {copied ? <CheckCircleIcon /> : <ContentCopyIcon />}
                            </IconButton>
                        </Tooltip>
                    </Box>

                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Meeting Link
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                        <TextField
                            fullWidth
                            value={meetingLink}
                            disabled
                            size="small"
                            multiline
                            rows={2}
                            sx={{ 
                                '& .MuiInputBase-input': {
                                    fontSize: '0.85rem'
                                }
                            }}
                        />
                        <Tooltip title={copied ? "Copied!" : "Copy"}>
                            <IconButton 
                                onClick={handleCopyLink}
                                sx={{
                                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                    color: 'white',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #764ba2, #667eea)'
                                    },
                                    height: 'fit-content'
                                }}
                            >
                                {copied ? <CheckCircleIcon /> : <ContentCopyIcon />}
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
                <Button onClick={onClose} variant="outlined">
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
}
