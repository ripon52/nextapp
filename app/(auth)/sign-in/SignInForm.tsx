import Link from "next/link";
import { FormInput } from "@/components/forms/FormField";
import { PasswordInput } from "@/components/forms/PasswordInput";
import { FormButton } from "@/components/forms/FormButton";

interface SignInFormProps {
  register: any;
  errors: any;
  isSubmitting: boolean;
  loading: boolean;
}

function SignInForm({ register, errors, isSubmitting, loading }: SignInFormProps) {
  return (
    <>
        {/* Email Component */}
        <FormInput 
            id="email"
            label="Email"
            icon={<i className="fa-solid fa-envelope"></i>}
            type="email"
            placeholder="your@email.com"
            register={register('email')}
            wrapper="form-group"
            error={errors.email ? errors.email.message : undefined}
        />

        {/* Password */}
        <PasswordInput
            id="password"
            label="Password"
            icon={<i className="fa-solid fa-lock"></i>}
            placeholder="Enter your password"
            register={register('password')}
            error={errors.password ? errors.password.message : undefined}
        />

        {/* Options */}
        <div className="form-options">
            <label className="form-check">
                <input
                type="checkbox"
                className="form-check-input"
                id="rememberMe"
                {...register('remember')}
                />
                <span className="form-check-label">Remember me</span>
            </label>
            <Link href="/forgot-password" className="forgot-link">
                Forgot password?
            </Link>
        </div>

        {/* Submit Button */}

        <FormButton className='btn-auth'>
            <span>{loading || isSubmitting ? 'Signing in...' : 'Sign In'}</span>
            <i className="fa-solid fa-arrow-right"></i>
        </FormButton>
    </>
  );
}

export default SignInForm;