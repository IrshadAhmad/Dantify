from fastapi import FastAPI
from app.middlewares import auth_middleware
from app.middlewares.cors_middleware import add_cors_middleware
from app.routers.auth_router import auth_router
from app.routers.user_router import user_router
from app.routers.clinic_router import clinic_router
from app.routers.dentist_router import dentist_router
from app.routers.insurer_router import insurer_router
from app.routers.patient_router import patient_router
from app.routers.appointment_router import appointment_router
from app.routers.service_router import service_router
from app.routers.appointment_status_router import appointment_status_router
from app.routers.plan_router import plan_router


app = FastAPI()

# Add CORS middleware
add_cors_middleware(app)

# Add authentication middleware
app.add_middleware(auth_middleware.AuthMiddleware)

# Include routers
app.include_router(auth_router, prefix="/api/auth", tags=["Authentication"])
app.include_router(user_router, prefix="/api/users", tags=["Users"])
app.include_router(clinic_router, prefix="/api/clinics", tags=["Clinics"])
app.include_router(dentist_router, prefix="/api/dentists", tags=["Dentists"])
app.include_router(insurer_router, prefix="/api/insurers", tags=["Insurers"])
app.include_router(patient_router, prefix="/api/patients", tags=["Patients"])
app.include_router(appointment_router, prefix="/api/appointments", tags=["appointments"])               
app.include_router(service_router, prefix="/api/services", tags=["services"])               
app.include_router(appointment_status_router, prefix="/api/appointment_status", tags=["appointment_status"])               
app.include_router(plan_router, prefix="/api/plans", tags=["plans"])  