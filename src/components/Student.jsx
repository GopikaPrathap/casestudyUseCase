import React, { useState } from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const Student = ({props}) => {

  let [status,setStatus]=useState("Absent")
  const changeStatus=()=>{  
  setStatus('Present')
  }

  return (
    <div>
     <Card sx={{ margin: 1 }}>
      <CardContent style={{textAlign:'center'}}>
        <Typography data-testid="student-info">
          {props.name} - {props.grade}
        </Typography>
       <p>status:{status}</p>
        <Button variant="contained" onClick={changeStatus}>Mark Attendance</Button>
      </CardContent> 
    </Card>
    </div>
  )
}

export default Student




