import { Box, Grid } from '@mui/material';
import Title from '../shared/Title';
import Header from './Header';

const AppLayout = () => (WrappedComponent) => {
    return (props) => {
        return (
            <>
                <Title />
                <Header />
{/* 
                <Box
                    display='flex'
                    height={'calc(100vh - 4rem)'}
                >
                    <Box
                        display='flex'
                        flex='1' 
                        height='100%'
                    >
                        First
                    </Box>

                    <Box
                        display='flex'
                        flex='1'
                        height='100%'
                        bgcolor='primary.main'
                    >
                        <WrappedComponent {...props} />
                    </Box>
                    <Box
                        display='flex'
                        flex='1'
                        height='100%'
                    >
                        Third
                    </Box>
                </Box> */}

                <Grid container height={'calc(100vh - 4rem)'} bgcolor='primary.main'>
                    <Grid size={{ sm: 4, md: 3}} sx={{ display: {xs: 'none', sm: 'block'} }} height='100%' bgcolor='secondary.main'>
                        First
                    </Grid>
                    <Grid size={{ xs:12, sm:8, md:5, lg:6}} height='100%' bgcolor='info.main'>
                        <WrappedComponent {...props} />
                    </Grid>
                    <Grid size={{ md:4, lg:3 }} sx={{ display: {xs: 'none', md: 'block'}, padding: '2rem', bgcolor: 'rgba(0,0,0,0.85)' }} height='100%' bgcolor='success.main'>
                        Third
                    </Grid>
                </Grid>
            </>
        );
    };
};

export default AppLayout;
