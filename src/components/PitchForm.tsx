import React, { useState } from 'react';
import { PlusCircle, Link, User, FileText } from 'lucide-react';
import { PitchFormData } from '../types/pitch';

interface PitchFormProps {
  onSubmit: (pitchData: PitchFormData) => void;
  isSubmitting?: boolean;
}

const PitchForm: React.FC<PitchFormProps> = ({ onSubmit, isSubmitting = false }) => {
  const [formData, setFormData] = useState<PitchFormData>({
    name: '',
    title: '',
    description: '',
    videoLink: '',
  });

  const [errors, setErrors] = useState<Partial<PitchFormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<PitchFormData> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.videoLink.trim()) {
      newErrors.videoLink = 'Link is required';
    } else if (!isValidUrl(formData.videoLink)) {
      newErrors.videoLink = 'Please enter a valid URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      setFormData({ name: '', title: '', description: '', videoLink: '' });
      setErrors({});
    }
  };

  const handleChange = (field: keyof PitchFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <PlusCircle className="w-6 h-6 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Submit Your Pitch</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <User className="w-4 h-4" />
            Your Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
              errors.name 
                ? 'border-red-300 focus:border-red-500' 
                : 'border-gray-200 focus:border-blue-500'
            } focus:outline-none`}
            placeholder="Enter your full name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <FileText className="w-4 h-4" />
            Pitch Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
              errors.title 
                ? 'border-red-300 focus:border-red-500' 
                : 'border-gray-200 focus:border-blue-500'
            } focus:outline-none`}
            placeholder="What's your pitch about?"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <FileText className="w-4 h-4" />
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={4}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
              errors.description 
                ? 'border-red-300 focus:border-red-500' 
                : 'border-gray-200 focus:border-blue-500'
            } focus:outline-none resize-none`}
            placeholder="Describe your pitch in detail..."
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Link className="w-4 h-4" />
            Pitch Link
          </label>
          <input
            type="url"
            value={formData.videoLink}
            onChange={(e) => handleChange('videoLink', e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
              errors.videoLink 
                ? 'border-red-300 focus:border-red-500' 
                : 'border-gray-200 focus:border-blue-500'
            } focus:outline-none`}
            placeholder="https://example.com/your-pitch"
          />
          {errors.videoLink && (
            <p className="text-red-500 text-sm mt-1">{errors.videoLink}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            Any valid URL (videos, documents, websites, etc.)
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full font-semibold py-4 px-6 rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-200 ${
            isSubmitting
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transform hover:scale-[1.02]'
          }`}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Pitch'}
        </button>
      </form>
    </div>
  );
};

export default PitchForm;