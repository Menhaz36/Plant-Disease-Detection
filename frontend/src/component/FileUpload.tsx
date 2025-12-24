import React from 'react'
import { useState,useEffect } from 'react';


type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

function FileUpload() {
    const [file, setFiles] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [status, setStatus] = useState<UploadStatus>('idle');
    const [data, setData] = useState<any>(null);
    
    const filehandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const target = e.target as HTMLInputElement & {
            files: FileList
        }

        const selectedFile = target.files[0];
        
        if (selectedFile) {
            setFiles(selectedFile);
            
            // Create preview URL
            const objectUrl = URL.createObjectURL(selectedFile);
            setPreviewUrl(objectUrl);
            
            // Reset status when new file is selected
            setStatus('idle');
            setData(null);
            
            console.log('Selected file:', selectedFile);
        }
    }
    
    
    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        }
    }, [previewUrl]);
    
    const fileUploading = async () => {
        if (!file) return;
        setStatus("uploading");
        console.log('Uploading file:', file.name);
        const formData = new FormData();
        formData.append('file', file);
        console.log(formData);

        try {
            const response = await fetch('http://127.0.0.1:8000/predict', {
                method: 'POST',
                body: formData,
            });
            setStatus('success');
            console.log('File uploaded successfully\n');
            const response_json = await response.json();
            setData(response_json);
            console.log('Response from server:', response_json);
        }
        catch (error) {
            setStatus('error');
            console.error('Upload error:', error);
        }
    }
    
    return (
        <div className='flex flex-col justify-center items-center 
              bg-gradient-to-r from-emerald-400/80 via-emerald-600/50 to-green-600
             rounded-xl p-6 min-h-52 w-96'>
            
            <input 
                id="Image"
                type="file" 
                accept="image/*"
                onChange={filehandler}
                className="mb-4"
            />

            {previewUrl && (
                <div className="mb-4">
                    <img 
                        src={previewUrl} 
                        alt="Preview" 
                        className="max-w-full max-h-64 rounded border-2 border-gray-600"
                    />
                </div>
            )}

            {file && status !== "uploading" && status !== "error" && (
                <button 
                    className='mt-2 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors' 
                    onClick={fileUploading}
                >
                    Upload
                </button>
            )}
            
            {status === "uploading" ? (
                <p className='mt-5 text-blue-400'>Uploading...</p>
            ) : status === "success" ? (
                <div className='mt-4 text-white text-center'>
                    <p className='text-green-400 mb-2'>✓ Upload successful!</p>
                    <p>Predicted: <span className='font-bold'>{data?.class}</span></p>
                    <p>Confidence: <span className='font-bold'>{data?.confidence}</span></p>
                </div>
            ) : status === "error" ? (
                <div className=' mt-5 h-10 w-30 bg-emerald-950 flex justify-center items-center rounded-md'>
                <p className='text-red-600'>Upload failed!</p>
                </div>
            ) : null}
        </div>
    )
}

export default FileUpload