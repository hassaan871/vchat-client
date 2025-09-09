import { Paper, styled } from '@mui/material';

export const AuthBackground = styled('div')({
    backgroundImage: 'linear-gradient(rgba(200,200,200,0.5),rgba(25,118,210))'
});

export const VisuallyHiddenInput = styled('input')({
    border: 0,
    clip: 'rect(0 0 0 0)',
    height: 1,
    margin: -1,
    overflow: 'hidden',
    padding: 0,
    position: 'absolute',
    whiteSpace: 'nowrap',
    width: 1
});
