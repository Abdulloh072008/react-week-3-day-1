import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';


export default function CardCategory({text,onDelete}) {
  return (
    <Card elevation={5} sx={{ minWidth: {lg:440,xs:200} }}>
      <CardContent>
        {text}
      </CardContent>
      <CardActions>
        <Button onClick={onDelete} size="small">Delete</Button>
        <Button onClick={onDelete} size="small">Edit</Button>
      </CardActions>
    </Card>
  );
}
