import React, { useCallback } from 'react';
import { Upload } from 'lucide-react';

const FileUpload = ({ onFileUpload }) => {
    const handleDrop = useCallback((e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.name.endsWith('.geojson')) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const json = JSON.parse(event.target.result);
                    onFileUpload(json);
                } catch (error) {
                    console.error('Error parsing GeoJSON', error);
                    alert('유효하지 않은 GeoJSON 파일입니다');
                }
            };
            reader.readAsText(file);
        } else {
            alert('.geojson 파일을 업로드해주세요');
        }
    }, [onFileUpload]);

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const json = JSON.parse(event.target.result);
                    onFileUpload(json);
                } catch (error) {
                    console.error('Error parsing GeoJSON', error);
                    alert('유효하지 않은 JSON입니다');
                }
            };
            reader.readAsText(file);
        }
    };

    return (
        <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-600 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer"
        >
            <input
                type="file"
                accept=".geojson"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
            />
            <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer">
                <Upload size={48} className="text-blue-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">GeoJSON 파일 업로드</h3>
                <p className="text-slate-400">서울 카페 데이터 파일을 드래그하거나 클릭하여 선택하세요</p>
            </label>
        </div>
    );
};

export default FileUpload;
