import React, { useState, useEffect } from 'react'
import {
    Box,
    Typography,
    Chip,
    LinearProgress
} from '@mui/material'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

export const MeetingTimer = ({ startTime }) => {
    const [duration, setDuration] = useState('00:00:00');

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const elapsed = Math.floor((now - new Date(startTime)) / 1000);

            const hours = Math.floor(elapsed / 3600);
            const minutes = Math.floor((elapsed % 3600) / 60);
            const seconds = elapsed % 60;

            const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
            setDuration(formattedTime);
        }, 1000);

        return () => clearInterval(interval);
    }, [startTime]);

    return (
        <Chip
            icon={<AccessTimeIcon />}
            label={duration}
            color="primary"
            variant="outlined"
            sx={{
                fontWeight: 600,
                fontSize: '1rem',
                padding: '8px'
            }}
        />
    );
};

export const CopyToClipboard = (text, label = 'Copied!') => {
    navigator.clipboard.writeText(text);
    return label;
};

export const MeetingStats = ({ participantCount, recordingTime }) => {
    return (
        <Box sx={{
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap',
            alignItems: 'center',
            p: 2,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 2,
            color: 'white'
        }}>
            <Typography variant="body2">
                👥 {participantCount} {participantCount === 1 ? 'Participant' : 'Participants'}
            </Typography>
            <Typography variant="body2">
                🔴 Recording
            </Typography>
            <Typography variant="body2">
                ⏱️ Duration: {recordingTime}
            </Typography>
        </Box>
    );
};
