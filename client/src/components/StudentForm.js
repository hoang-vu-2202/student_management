import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { 
  TextField, Button, Typography, Paper, Grid, 
  FormControl, InputLabel, Select, MenuItem, Box
} from '@mui/material';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';

const StudentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const formik = useFormik({
    initialValues: {
      studentId: '',
      fullName: '',
      email: '',
      class: '',
      faculty: 'Công nghệ thông tin',
      phone: '',
      gpa: ''
    },
    validationSchema: Yup.object({
      studentId: Yup.string().required('Bắt buộc nhập'),
      fullName: Yup.string().required('Bắt buộc nhập'),
      email: Yup.string().email('Email không hợp lệ').required('Bắt buộc nhập'),
      class: Yup.string().required('Bắt buộc nhập'),
      faculty: Yup.string().required('Bắt buộc chọn'),
      phone: Yup.string().matches(/^[0-9]{10,11}$/, 'Số điện thoại không hợp lệ').required('Bắt buộc nhập'),
      gpa: Yup.number()
        .min(0, 'Điểm không được nhỏ hơn 0')
        .max(4, 'Điểm không được lớn hơn 4')
        .required('Bắt buộc nhập')
    }),
    onSubmit: async (values) => {
      try {
        if (isEdit) {
          await axios.put(`http://localhost:5000/api/students/${id}`, values);
        } else {
          await axios.post('http://localhost:5000/api/students', values);
        }
        navigate('/');
      } catch (error) {
        console.error('Error saving student:', error);
      }
    }
  });

  React.useEffect(() => {
    const fetchStudent = async () => {
      if (isEdit) {
        try {
          const response = await axios.get(`http://localhost:5000/api/students/${id}`);
          formik.setValues(response.data);
        } catch (error) {
          console.error('Error fetching student:', error);
        }
      }
    };
    fetchStudent();
  }, [id]);

  return (
    <Paper elevation={3} style={{ padding: '20px', maxWidth: '800px', margin: '20px auto' }}>
      <Typography variant="h5" gutterBottom>
        {isEdit ? 'Cập nhật thông tin sinh viên' : 'Thêm mới sinh viên'}
      </Typography>
      
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              id="studentId"
              name="studentId"
              label="Mã sinh viên"
              value={formik.values.studentId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.studentId && Boolean(formik.errors.studentId)}
              helperText={formik.touched.studentId && formik.errors.studentId}
              margin="normal"
              disabled={isEdit}
            />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              id="fullName"
              name="fullName"
              label="Họ và tên"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.fullName && Boolean(formik.errors.fullName)}
              helperText={formik.touched.fullName && formik.errors.fullName}
              margin="normal"
            />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              id="email"
              name="email"
              label="Email"
              type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              margin="normal"
            />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              id="class"
              name="class"
              label="Lớp"
              value={formik.values.class}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.class && Boolean(formik.errors.class)}
              helperText={formik.touched.class && formik.errors.class}
              margin="normal"
            />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <FormControl fullWidth margin="normal">
              <InputLabel id="faculty-label">Khoa</InputLabel>
              <Select
                labelId="faculty-label"
                id="faculty"
                name="faculty"
                value={formik.values.faculty}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.faculty && Boolean(formik.errors.faculty)}
                label="Khoa"
              >
                <MenuItem value="Công nghệ thông tin">Công nghệ thông tin</MenuItem>
                <MenuItem value="Điện - Điện tử">Điện - Điện tử</MenuItem>
                <MenuItem value="Cơ khí">Cơ khí</MenuItem>
                <MenuItem value="Kinh tế">Kinh tế</MenuItem>
                <MenuItem value="Ngoại ngữ">Ngoại ngữ</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              id="phone"
              name="phone"
              label="Số điện thoại"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
              margin="normal"
            />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              id="gpa"
              name="gpa"
              label="Điểm TB"
              type="number"
              step="0.01"
              value={formik.values.gpa}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.gpa && Boolean(formik.errors.gpa)}
              helperText={formik.touched.gpa && formik.errors.gpa}
              margin="normal"
            />
          </Grid>
          
          <Grid item xs={12}>
            <Box display="flex" justifyContent="flex-end" mt={2}>
              <Button 
                component={Link} 
                to="/" 
                color="inherit" 
                style={{ marginRight: '10px' }}
              >
                Hủy
              </Button>
              <Button 
                type="submit" 
                variant="contained" 
                color="primary"
              >
                {isEdit ? 'Cập nhật' : 'Thêm mới'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default StudentForm;
