// import dependencies
// 
import express from "express";
import cors from "cors";
import multer from "multer";
import { GoogleGenAI } from "@google/genai";

import 'dotenv/config'

// inisialisasi aplikasi

// deklarasi variable
// [const | let] [namaVariabel] = [value]

const app = express();
const upload = multer();

const ai = new GoogleGenAI({});

// inisialisasi middleware

app.use(cors());  //Cross origin resource sharing
app.use(express.json());

// inisialisasi routing 
// generate-text 
app.post('/generate-text', async(req,res)=>{
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== 'string') {
        res.status(400).json({
            success : false,
            message : 'prompt harus berupa string',
            data : null
        });
        return;
    }

    try {
        const airesponse = await ai.models.generateContent({
            model : 'gemini-2.5-flash',
            contents : [
                {text : prompt}
            ],
            // optional config
            config : {
                systemInstruction : 'Harus dibalas dalam bahasa Jawa'
            }
        });
        
        res.status(200).json({
            success : true,
            message : 'Berhasil dijawab Gemini',
            data : airesponse.text
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'Gagal, server sepertinya bermasalah',
            data : null
        });
    }

});

// generate-from-image
app.post('/generate-from-image', upload.single('image'), async (req, res) => {
    const { prompt } = req.body;
    const imageBase64 = req.file.buffer.toString('base64');

    try {
        const resp = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                { text: prompt },
                { inlineData: { mimeType: req.file.mimetype, data: imageBase64 } }
            ],
            // optional config
            config: {
                systemInstruction: 'Harus dibalas dalam bahasa Jawa'
            }
        });

        res.status(200).json({
            success: true,
            message: 'Berhasil dijawab Gemini',
            data: airesponse.text
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Gagal, server sepertinya bermasalah',
            data: null
        });        
    }
    
});

// generate-from-document
app.post('/generate-from-image', upload.single('document'), async (req, res) => { 
    const { prompt } = req.body;
    const docBase64 = req.file.buffer.toString('base64');

    try {
        const resp = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                { text: prompt || "Ringkas dokumen berikut:" },
                { inlineData: { mimeType: req.file.mimetype, data: docBase64 } }
            ],
            // optional config
            config: {
                systemInstruction: 'Harus dibalas dalam bahasa Jawa'
            }
        });

        res.status(200).json({
            success: true,
            message: 'Berhasil dijawab Gemini',
            data: airesponse.text
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Gagal, server sepertinya bermasalah',
            data: null
        });
    }

});

// generate-from-audio
app.post('/generate-from-image', upload.single('audio'), async (req, res) => { 
    const { prompt } = req.body;
    const audioBase64 = req.file.buffer.toString('base64');

    try {
        const resp = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                { text: prompt || "Transkrip audio berikut"},
                { inlineData: { mimeType: req.file.mimetype, data: audioBase64 } }
            ],
            // optional config
            config: {
                systemInstruction: 'Harus dibalas dalam bahasa Jawa'
            }
        });

        res.status(200).json({
            success: true,
            message: 'Berhasil dijawab Gemini',
            data: airesponse.text
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Gagal, server sepertinya bermasalah',
            data: null
        });
    }

});


app.listen(3000, ()=> console.log('Server on port 3000'));