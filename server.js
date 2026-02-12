const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    // ข้อมูลแรง G จริงจากไฟล์เอกสาร oppp.pdf
    const vibrationData = [
        { id: 1, context: 'รถจอดนิ่ง', value: '1.0', status: 'Normal', desc: 'สถานะจอดพัก แรงโน้มถ่วงโลกปกติ', time: '10:00:01' },
        { id: 2, context: 'ถนนเรียบ (ทางด่วน)', value: '1.05', status: 'Normal', desc: 'ขับขี่ปกติ มีการสั่นสะเทือนจากพื้นผิวเล็กน้อย', time: '10:05:20' },
        { id: 3, context: 'ลูกระนาด (Speed Bump)', value: '1.7', status: 'Warning', desc: 'ตรวจพบการกระแทกชั่วขณะ ความแรงปานกลาง', time: '10:12:45' },
        { id: 4, context: 'หลุมลึก (Pothole)', value: '3.4', status: 'Danger', desc: 'อันตราย! ตรวจพบแรงกระแทกสูง (Impulse)', time: '10:15:10' },
        { id: 5, context: 'รถแข่ง/ช่วงล่างแข็ง', value: '5.0', status: 'Danger', desc: 'การสั่นสะเทือนรุนแรงต่อเนื่อง ผิดปกติ', time: '10:20:05' }
    ];

    res.render('dashboard', { 
        user: 'Guest User', 
        data: vibrationData 
    }); 
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});