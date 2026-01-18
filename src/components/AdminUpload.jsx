import { useParams } from 'react-router';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axiosClient from '../utils/axiosClient';

function AdminUpload() {
  const { problemId } = useParams();

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
    clearErrors
  } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    clearErrors();
    setSuccess(false);

    try {
      await axiosClient.post('/video/save', {
        problemId,
        youtubeUrl: data.youtubeUrl
      });

      setSuccess(true);
      reset();
    } catch (err) {
      console.error(err);
      setError('root', {
        type: 'manual',
        message: err.response?.data?.error || 'Failed to save YouTube video'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Add Editorial Video (YouTube)</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* YouTube URL Input */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">YouTube Video Link</span>
              </label>

              <input
                type="text"
                placeholder="https://www.youtube.com/watch?v=abc123"
                {...register('youtubeUrl', {
                  required: 'YouTube URL is required',
                  validate: (value) =>
                    /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//.test(value) ||
                    'Enter a valid YouTube URL'
                })}
                className={`input input-bordered w-full ${
                  errors.youtubeUrl ? 'input-error' : ''
                }`}
                disabled={submitting}
              />

              {errors.youtubeUrl && (
                <label className="label">
                  <span className="label-text-alt text-error">
                    {errors.youtubeUrl.message}
                  </span>
                </label>
              )}
            </div>

            {/* Error Message */}
            {errors.root && (
              <div className="alert alert-error">
                <span>{errors.root.message}</span>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="alert alert-success">
                <span>✅ YouTube video added successfully!</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="card-actions justify-end">
              <button
                type="submit"
                disabled={submitting}
                className={`btn btn-primary ${submitting ? 'loading' : ''}`}
              >
                {submitting ? 'Saving...' : 'Save Video'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminUpload;
