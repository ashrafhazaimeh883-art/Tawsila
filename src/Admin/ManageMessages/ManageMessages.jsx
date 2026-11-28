// import { Container, Grid,Card, CardContent, Typography, CardActions, Button, Rating } from "@mui/material";
// import { useMessgaes } from "../../Hooks/useMessages";

// export default function ManageMessages(){
//     const {messages} =useMessgaes();
//     return<>
//     <Container>
//         <Grid container spacing={4}>
//             {messages.map((msg) => {
//                 return <Grid key={msg.id} size={{ xs: 12, sm: 6, md: 4 }}>
//                 <Card>
//                     <CardContent>
//                         <Typography>{msg.userName}</Typography>
//                         <Typography>{msg.userEmail}</Typography>
//                         <Typography>{msg.userMessage ?? msg.userMessages}</Typography>
//                         <Rating value={Number(msg.userRating) || 0} readOnly />
//                     </CardContent>
//                     <CardActions>
//                         <Button color="error">Reject</Button>
//                         <Button color="success">Approve</Button>
//                     </CardActions>

//                 </Card>
                
                
                
//                 </Grid> 

//             })}

//         </Grid>
//     </Container>
    
    
    
//     </>
// }
 import { Container, Grid, Card, CardContent, Typography, CardActions, Button, Rating } from "@mui/material";
import { useMessgaes } from "../../Hooks/useMessages";
import { FallingLeaves } from "falling-leaves/react";
  export default function ManageMessages() {
    const { messages } = useMessgaes();
    return <>
  
        <Container maxWidth="lg" sx={{ py: 5 }}>
             <FallingLeaves fullScreen shapes={["maple"]}/>
            <Typography variant="h4" sx={{ mb: 3 }}>Manage Messages</Typography>
            {messages.length === 0 ? (
                <Typography>No messages found.</Typography>
            ) : <Grid container spacing={3}>
                {messages.map((msg) => {
                    return <Grid key={msg.id} size={{ xs: 12, sm: 6, md: 4 }}>
                        <Card
                            elevation={0}
                            sx={{
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: 'space-between',
                                borderRadius: 3,
                                border: '1px solid',
                                borderColor: 'divider',
                                bgcolor: 'background.paper',
                                transition: 'all 0.25s ease-in-out',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 12px 24px -10px rgba(0, 0, 0, 0.12)',
                                    borderColor: 'primary.light',
                                },
                            }}
                        >
                            <CardContent sx={{ p: 3, flexGrow: 1 }}>
                                <Typography
                                    variant="h6"
                                    sx={{ fontWeight: 700, color: 'text.primary', mb: 0.25 }}
                                >
                                    {msg.userName}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{ color: 'text.secondary', mb: 2, fontSize: '0.85rem' }}
                                >
                                    {msg.userEmail}
                                </Typography>

                                <Rating
                                    value={Number(msg.userRating) || 0}
                                    readOnly
                                    size="small"
                                    sx={{ mb: 2 }}
                                />

                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: 'text.primary',
                                        bgcolor: 'action.hover',
                                        p: 2,
                                        borderRadius: 2,
                                        lineHeight: 1.6,
                                        fontSize: '0.95rem',
                                        wordBreak: 'break-word',
                                    }}
                                >
                                    {msg.userMessage ?? msg.userMessages}
                                </Typography>
                            </CardContent>

                            <CardActions
                                sx={{
                                    px: 3,
                                    pb: 2.5,
                                    pt: 0,
                                    justifyContent: 'flex-end',
                                    gap: 1.5,
                                }}
                            >
                                <Button
                                    variant="outlined"
                                    color="error"
                                    size="small"
                                    sx={{
                                        borderRadius: 2,
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        px: 2,
                                    }}
                                >
                                    Reject
                                </Button>
                                <Button
                                    variant="contained"
                                    color="success"
                                    disableElevation
                                    size="small"
                                    sx={{
                                        borderRadius: 2,
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        px: 2,
                                    }}
                                >
                                    Approve
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                })}
            </Grid>}
        </Container>
    </>
}