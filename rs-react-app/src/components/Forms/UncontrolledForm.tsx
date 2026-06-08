import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { formSchema, type FormData } from '../../schemas/formSchema';
import { useSubmissionStore } from '../../store/submissionStore';
import { useCountries } from '../../hooks/useCountries';
import './FormStyles.css';

interface UncontrolledFormProps {
  onSuccess: () => void;
}

export const UncontrolledForm = ({ onSuccess }: UncontrolledFormProps) => {
  const { register, handleSubmit, formState: { errors }, setValue  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });
  
  const addSubmission = useSubmissionStore((state) => state.addSubmission);
  const { countries, loading: countriesLoading } = useCountries();
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const onSubmit = (data: FormData) => {
    addSubmission(data);
    onSuccess();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const validTypes = ['image/jpeg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      alert('Only PNG and JPEG images are allowed');
      return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
      alert('Image size must be less than 2MB');
      return;
    }
    
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setImagePreview(base64);
      setValue('image', base64);
    };
    reader.readAsDataURL(file);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form" data-testid="uncontrolled-form">
      <div className="form-field">
        <label htmlFor="name">Name *</label>
        <input id="name" data-testid="name-input" {...register('name')} />
        {errors.name && <span className="error">{errors.name.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="age">Age *</label>
        <input id="age" type="number" {...register('age', { valueAsNumber: true })} />
        {errors.age && <span className="error">{errors.age.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="email">Email *</label>
        <input id="email" data-testid="email-input" type="email" {...register('email')} />
        {errors.email && <span className="error">{errors.email.message}</span>}
      </div>

      <div className="form-field">
        <label>Gender *</label>
        <div className="radio-group">
          <label><input type="radio" value="male" {...register('gender')} /> Male</label>
          <label><input type="radio" value="female" {...register('gender')} /> Female</label>
          <label><input type="radio" value="other" {...register('gender')} /> Other</label>
        </div>
        {errors.gender && <span className="error">{errors.gender.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="country">Country *</label>
        <select id="country" {...register('country')} disabled={countriesLoading}>
          <option value="">Select a country</option>
          {countries.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.country && <span className="error">{errors.country.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="password">Password *</label>
        <input id="password" type="password" {...register('password')} />
        {errors.password && <span className="error">{errors.password.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="confirmPassword">Confirm Password *</label>
        <input id="confirmPassword" type="password" {...register('confirmPassword')} />
        {errors.confirmPassword && <span className="error">{errors.confirmPassword.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="image">Profile Image (PNG/JPEG, max 2MB) *</label>
        <input id="image" type="file" accept="image/png,image/jpeg" onChange={handleImageChange} />
        {imagePreview && <img src={imagePreview} alt="Preview" className="image-preview" />}
        {errors.image && <span className="error">{errors.image.message}</span>}
      </div>

      <div className="form-field checkbox">
        <label>
          <input type="checkbox" {...register('terms')} />
          I accept the Terms and Conditions *
        </label>
        {errors.terms && <span className="error">{errors.terms.message}</span>}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};