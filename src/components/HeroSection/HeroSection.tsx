import React from "react";
import { Grid , Typography , Box , IconButton} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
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
                alignContent= 'center'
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

                <Box sx={{ display: 'flex', gap: 2.5, mt: 3 }}>
                    <IconButton 
                        component="a"
                        href="https://github.com/ShaharWiss"
                        target="_blank"
                        sx={{ 
                            color: '#fff',
                            p: 1.5,
                            transition: 'all 0.3s',
                            '&:hover': {
                                color: '#000',
                                transform: 'translateY(-2px)',
                                backgroundColor: 'rgba(255,255,255,0.1)'
                            }
                        }}
                    >
                        <GitHubIcon fontSize="large" />
                    </IconButton>

                    <IconButton 
                        component="a"
                        href="https://www.linkedin.com/in/shahar-wissbecker"
                        target="_blank"
                        sx={{ 
                            color: '#fff',
                            p: 1.5,
                            transition: 'all 0.3s',
                            '&:hover': {
                                color: '#0077b5',
                                transform: 'translateY(-2px)',
                                backgroundColor: 'rgba(255,255,255,0.1)'
                            }
                        }}
                    >
                        <LinkedInIcon fontSize="large" />
                    </IconButton>

                    <IconButton 
                        component="a"
                        href="mailto:Shahar939@gmail.com"
                        sx={{ 
                            color: '#fff',
                            p: 1.5,
                            transition: 'all 0.3s',
                            '&:hover': {
                                transform: 'translateY(-2px)',
                                backgroundColor: 'rgba(255,255,255,0.1)'
                            }
                        }}
                    >
                        <EmailOutlinedIcon fontSize="large" />
                    </IconButton>
                </Box>
            </Grid>

            {/* Right side of the Hero Section */}
            <Grid
                container
                size={{ xs: 12, md: 6 }}
                justifyContent='center'
                sx={{ position: 'relative' }}
            >
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '80%',
                        height: '80%', 
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(240, 232, 230, 0.25) 0%, rgba(240, 232, 230, 0) 70%)',
                        filter: 'blur(40px)',
                        zIndex: 0
                    }}
                />

                <Box
                    component="img"
                    src={my_ai_picture_removedbg}
                    alt="Shahar Illustration"
                    sx={{
                        width: '100%',
                        maxWidth: '280px',
                        zIndex: 1,
                        filter: 'drop-shadow(0px 10px 20px rgba(0,0,0,0.2))' 
                    }}
                />
            </Grid>
        </Grid>
    )
}

export default HeroSection;