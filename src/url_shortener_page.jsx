// url shortener page

// page should shorten up to 5 URLs concurrently. For each url, the user should be able to provide:
// -->original long url
// -->validity period(30 min)
// -->optional preferred shortcode
import React, { useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import './UrlShortenerPage.css';

function UrlShortenerPage() {
    const { register, handleSubmit, reset } = useForm();
    const [urls, setUrls] = useState([{ originalUrl: '', shortcode: '', validity: '30' }]);
    const [shortenedUrls, setShortenedUrls] = useState([]);
    
    const onSubmit = async (data) => {
        try {
            const promises = data.urls.map(async (urlData) => {
                const response = await axios.post('/api/shorten', {
                    originalUrl: urlData.originalUrl,
                    shortcode: urlData.shortcode || undefined,
                    validity: parseInt(urlData.validity)
                });
                return response.data;
            });
            
            const results = await Promise.all(promises);
            setShortenedUrls(results);
            
            results.forEach((result, index) => {
                toast.success(`URL ${index + 1} shortened: ${result.shortUrl}`);
            });
            
            reset();
            setUrls([{ originalUrl: '', shortcode: '', validity: '30' }]);
        } catch (error) {
            toast.error('Error shortening URLs');
            console.error('Error:', error);
        }
    };
    
    const addUrlField = () => {
        if (urls.length < 5) {
            setUrls([...urls, { originalUrl: '', shortcode: '', validity: '30' }]);
        } else {
            toast.warning('Maximum 5 URLs allowed');
        }
    };
    
    const removeUrlField = (index) => {
        const newUrls = urls.filter((_, i) => i !== index);
        setUrls(newUrls);
    };
    
    return (
        <div className="url-shortener-page">
            <h1>URL Shortener</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                {urls.map((url, index) => (
                    <div key={index} className="url-field">
                        <input
                            type="url"
                            placeholder="Original URL"
                            {...register(`urls[${index}].originalUrl`, { required: true })}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Preferred Shortcode (optional)"
                            {...register(`urls[${index}].shortcode`)}
                        />
                        <select {...register(`urls[${index}].validity`)}>
                            <option value="30">30 minutes</option>
                            <option value="60">60 minutes</option>
                            <option value="120">2 hours</option>
                        </select>
                        {urls.length > 1 && (
                            <button type="button" onClick={() => removeUrlField(index)}>
                                Remove
                            </button>
                        )}
                    </div>
                ))}
                <div className="button-group">
                    <button type="button" onClick={addUrlField} disabled={urls.length >= 5}>
                        Add another URL
                    </button>
                    <button type="submit">Shorten URLs</button>
                </div>
            </form>
            
            {shortenedUrls.length > 0 && (
                <div className="results">
                    <h2>Shortened URLs:</h2>
                    {shortenedUrls.map((url, index) => (
                        <div key={index} className="result-item">
                            <p><strong>Original:</strong> {url.originalUrl}</p>
                            <p><strong>Short:</strong> <a href={url.shortUrl} target="_blank" rel="noopener noreferrer">{url.shortUrl}</a></p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default UrlShortenerPage;
