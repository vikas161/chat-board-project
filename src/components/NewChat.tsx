import React, { useState } from 'react'
import { Box, Paper, Typography, TextField, Button } from '@mui/material'
import { useChatStore } from '../store/chatStore'
import ButtonAppBar from './ButtonAppBar'
import IconButton from '@mui/material/IconButton';
import StarIcon from '@mui/icons-material/Star';
import SendIcon from '@mui/icons-material/Send';
import AttachmentPopup from './AttachmentPopup';

export default function NewChat() {
const createChat = useChatStore((s) => s.createChat)
const setActive = useChatStore((s) => s.setActiveChat)
const [text, setText] = useState('')


// function start() {
// const id = createChat([])
// setActive(id)
// // send first message via store
// // small delay to let setActive update
// setTimeout(() => {
// // direct store call to send message
// const store = require('../store/chatStore')
// }, 0)
// }

return (
  
 <Box
    sx={{
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "50px",
  backgroundColor: "#FDFDFD",

  borderTop: "1px solid #e0e0e0",
  borderLeft: "1px solid #e0e0e0",
  borderTopLeftRadius: "24px",

  width: {
       
    lg: 1185,    
  },

  height: {
    md: 680,      
  },
}}

    >
      <Box sx={{ display: "flex",           
    justifyContent: "space-between",
    alignItems: "center",
    width: "1104px",             
    height: "68px",              
    borderBottom: "1px solid #e0e0e0",
    pt: 3,                       
    pb: 3,                       
    pr: 6,                       
    pl: 6,    }}>
        <ButtonAppBar />
      </Box>

      <Box sx={{   
        display: "flex",
    flexDirection: "column",  
    width: "692px",           
    height: "424px",          
    gap: "38px",
     }}>
      <Box
        sx={{
          display: "flex",
    flexDirection: "column", 
    width: "456px",          
    alignItems: "flex-start"
         
        }}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 1, textAlign: "center" }}
        >
        👋 Hi Laurence!
        </Typography>
        <Typography
          variant="h3"
          sx={{
            color: "#1f2937",
                alignItems: "flex-start",
          }}
        >
        What do you want to learn today?
        </Typography>
</Box>
        <Box sx={{ display: "flex",
    flexDirection: "row",  
    width: "692px",  
    height: "236px",      
    gap: 4,  }}>
 
  <Paper
    onClick={() => setText("Give me a concise summary of this meeting transcript")}
    sx={{
      flex: 1,
      p: 2,
      minHeight: 120,
      borderRadius: 3,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
                background: "linear-gradient(90deg, #f9f0ff 0%, #eef2ff 100%)",

      border: "1px solid #E0E0E0",
      transition: "all 0.2s ease-in-out",
      cursor: "pointer",
      "&:hover": { boxShadow: 4 },
    }}
    elevation={0}
  >
    <IconButton size="small" sx={{ alignSelf: "flex-start", color: "#9CA3AF" }}>
      <StarIcon fontSize="small" />
    </IconButton>
    <Typography sx={{ mt: 1 }}>
      Give me a concise summary of this meeting transcript
    </Typography>
  </Paper>

  <Paper
    onClick={() => setText("Write a product description for a minimalist smartwatch")}
    sx={{
      flex: 1,
      p: 2,
      minHeight: 130,
      borderRadius: 3,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
          background: "linear-gradient(90deg, #f9f0ff 0%, #eef2ff 100%)",
      border: "1px solid #E0E0E0",
      transition: "all 0.2s ease-in-out",
      cursor: "pointer",
      "&:hover": { boxShadow: 4 },
    }}
    elevation={0}
  >
    <IconButton size="small" sx={{ alignSelf: "flex-start", color: "#9CA3AF" }}>
      <StarIcon fontSize="small" />
    </IconButton>
    <Typography sx={{ mt: 1 }}>
      Write a product description for a minimalist smartwatch
    </Typography>
  </Paper>

  <Paper
    onClick={() => setText("Provide a polite response to a customer asking for a refund")}
    sx={{
      flex: 1,
      p: 2,
      minHeight: 120,
      borderRadius: 3,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
          background: "linear-gradient(90deg, #f9f0ff 0%, #eef2ff 100%)",
      border: "1px solid #E0E0E0",
      transition: "all 0.2s ease-in-out",
      cursor: "pointer",
      "&:hover": { boxShadow: 4 },
    }}
    elevation={0}
  >
    <IconButton
      size="small"
      sx={{
        alignSelf: "flex-start",
        backgroundColor: "linear-gradient(90deg, #f9f0ff 0%, #eef2ff 100%)",
        color: "#9CA3AF",
        "&:hover": { backgroundColor: "#1E40AF" },
      }}
    >
      <StarIcon fontSize="small" />
    </IconButton>
    <Typography sx={{ mt: 1 }}>
      Provide a polite response to a customer asking for a refund
    </Typography>
  </Paper>
</Box>

      </Box>

      
      <Box
        sx={{
          display: "flex",
    flexDirection: "column",
    width: "692px",  
    height: "162px",             
    border: "1px solid #e0e0e0",  
    borderTopLeftRadius: 4,       
    borderTopRightRadius: 4,
    pt: 3,                        
    pb: 3,                        
    pr: 2,                        
    pl: 2,                        
    gap: 2,    
    position: "fixed",
    bottom: 0,
    p: 2,
        }}
      >

        <Box sx={{ position: "relative" }}>
          <TextField
            fullWidth
            placeholder="Ask me a question..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            multiline
            minRows={2}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "16px",
                paddingRight: "70px",
              },
              "& fieldset": {
                borderColor: "#E0E0E0",
              },
            }}
          />
                  </Box>


<Box sx={{display: "flex",
    flexDirection: "row",
    width: "676px", 
    height: "44px",             
    justifyContent: "space-between",
    alignItems: "center", 
    }}>
      <Box sx={{
    position: "absolute",
              mt: 8
  }}>
          {/* <AttachmentPopup /> */}
          </Box>

          <IconButton
            onClick={() => {
              if (text.trim() === '') return;
              const id = createChat(text);
              setActive(id);
              const store = require("../store/chatStore");
              const s = store.useChatStore.getState();
              s.sendMessage(text);
            }}
            sx={{
              position: "absolute",
              bottom: 16,
              right: 16,
              backgroundColor: "#007BFF",
              color: "#fff",
              width: 40,
              height: 40,
              borderRadius: "50%",
              "&:hover": { backgroundColor: "#0066e3" },
            }}
          >
            <SendIcon  />
          </IconButton>
          </Box>
      </Box>
    </Box>
)
}
