import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export const redirectBasedOnRole = (role_id: number, router: AppRouterInstance) => {
  switch (role_id) {
    case 1:
      router.push('/superadmin');
      break;
    case 2:
      router.push('/clinic');
      break;
    case 3:
      router.push('/dentist');
      break;
    case 4:
      router.push('/patient');
      break;
    default:
      router.push('/dashboard'); // Fallback route
  }
};