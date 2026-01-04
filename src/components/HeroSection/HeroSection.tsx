import React from "react";
import { Grid , Typography , Button , Box } from '@mui/material';
import my_ai_picture_removedbg from '../../assets/images/my_ai_picture_removedbg.png';

const HeroSection: React.FC = () => {
    return (
        <Grid 
            container
            alignItems= 'center'
            sx={{
                pt: 7,
                px: { xs: 2, md: 10 }
            }}
        >
            {/* Left side of the Hero Section */}
            <Grid
                container
                size={{ xs: 12, md: 6 }}
                direction= 'column'
                alignContent='flex-end'
                spacing={2}
            >
                <Typography 
                    variant="h2" 
                    component="h1" 
                    fontWeight="bold"
                    sx={{ whiteSpace: 'pre-line' }}
                >
                    {`Hello, I'm Shahar`}
                </Typography>
                <Typography 
                    variant="h3"
                    fontWeight="bold"
                >
                    Software Engineer
                </Typography>
                <Typography
                    variant="h4"
                >
                    Welcome to my Portfolio.
                </Typography>

                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button 
                        variant="contained"
                        sx={{ 
                            backgroundColor: '#F0E8E6',
                            color: '#000',
                            boxShadow: '0 0 0 2px #d3cccb',
                            fontSize: '1.2rem',
                            px: 3,
                            py: 1.5,
                            borderRadius: '10px',
                            marginTop: '20px',
                            '&:hover': {
                                boxShadow: '0 0 10px rgba(255, 255, 255, 0.4)',
                                transform: 'scale(1.04)',
                                transition: 'all 0.3s ease',
                            }
                        }}
                    >
                        Contact Me
                    </Button>
                </Box>
            </Grid>

            {/* Right side of the Hero Section */}
            <Grid
                container
                size={{ xs: 12, md: 6 }}
                justifyContent='center'
            >
                <Box
                    component="img"
                    src={my_ai_picture_removedbg}
                    alt="Shahar Illustration"
                />
            </Grid>
        </Grid>
    )
}

export default HeroSection;