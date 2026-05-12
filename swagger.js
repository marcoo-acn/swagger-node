import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Patient API',
            version: '1.0.0',
            description: 'REST API for managing patient records',
        },
        servers: [
            {
                url: 'http://localhost:3000/api/v1',
                description: 'Local development server',
            },
        ],
        components: {
            schemas: {
                Patient: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            format: 'uuid',
                            description: 'Auto-generated unique identifier',
                            example: '621c7f80-cefb-47d5-b2b4-01f7c3f25b99',
                        },
                        patient_id: {
                            type: 'string',
                            description: 'Human-readable patient identifier',
                            example: 'P1002',
                        },
                        patient_name: {
                            type: 'string',
                            description: 'Full name of the patient',
                            example: 'Jane Smith',
                        },
                        gender: {
                            type: 'string',
                            description: 'Gender of the patient',
                            example: 'Female',
                        },
                        date_of_birth: {
                            type: 'string',
                            format: 'date',
                            description: 'Date of birth (YYYY-MM-DD)',
                            example: '1990-09-28',
                        },
                        visit_date: {
                            type: 'string',
                            format: 'date',
                            description: 'Date of visit (YYYY-MM-DD)',
                            example: '2023-01-05',
                        },
                        symptoms: {
                            type: 'string',
                            description: 'Reported symptoms',
                            example: 'Cough and Sore Throat',
                        },
                        diagnosis: {
                            type: 'string',
                            description: 'Medical diagnosis',
                            example: 'Bronchitis',
                        },
                        medication: {
                            type: 'string',
                            description: 'Prescribed medication',
                            example: 'Amoxicillin',
                        },
                        dosage: {
                            type: 'string',
                            description: 'Medication dosage',
                            example: '500mg',
                        },
                    },
                },
                PatientInput: {
                    type: 'object',
                    required: ['patient_id', 'patient_name', 'gender', 'date_of_birth', 'visit_date', 'symptoms', 'diagnosis', 'medication', 'dosage'],
                    properties: {
                        patient_id: {
                            type: 'string',
                            example: 'P1006',
                        },
                        patient_name: {
                            type: 'string',
                            example: 'John Doe',
                        },
                        gender: {
                            type: 'string',
                            example: 'Male',
                        },
                        date_of_birth: {
                            type: 'string',
                            format: 'date',
                            example: '1985-04-12',
                        },
                        visit_date: {
                            type: 'string',
                            format: 'date',
                            example: '2024-06-01',
                        },
                        symptoms: {
                            type: 'string',
                            example: 'Fever and Chills',
                        },
                        diagnosis: {
                            type: 'string',
                            example: 'Influenza',
                        },
                        medication: {
                            type: 'string',
                            example: 'Tamiflu',
                        },
                        dosage: {
                            type: 'string',
                            example: '75mg',
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        error: {
                            type: 'string',
                            example: 'No patient found with the provided ID.',
                        },
                    },
                },
            },
            examples: {
                PatientExample: {
                    summary: 'A sample patient record',
                    value: {
                        id: '621c7f80-cefb-47d5-b2b4-01f7c3f25b99',
                        patient_id: 'P1002',
                        patient_name: 'Jane Smith',
                        gender: 'Female',
                        date_of_birth: '1990-09-28',
                        visit_date: '2023-01-05',
                        symptoms: 'Cough and Sore Throat',
                        diagnosis: 'Bronchitis',
                        medication: 'Amoxicillin',
                        dosage: '500mg',
                    },
                },
                PatientListExample: {
                    summary: 'A list of two patient records',
                    value: [
                        {
                            id: '621c7f80-cefb-47d5-b2b4-01f7c3f25b99',
                            patient_id: 'P1002',
                            patient_name: 'Jane Smith',
                            gender: 'Female',
                            date_of_birth: '1990-09-28',
                            visit_date: '2023-01-05',
                            symptoms: 'Cough and Sore Throat',
                            diagnosis: 'Bronchitis',
                            medication: 'Amoxicillin',
                            dosage: '500mg',
                        },
                        {
                            id: '4aff6cbc-892b-4dbf-bfa7-ad0f0a346eb1',
                            patient_id: 'P1003',
                            patient_name: 'Michael Johnson',
                            gender: 'Male',
                            date_of_birth: '1978-06-15',
                            visit_date: '2023-01-08',
                            symptoms: 'Headache',
                            diagnosis: 'Migraine',
                            medication: 'Ibuprofen',
                            dosage: '400mg',
                        },
                    ],
                },
                PatientInputExample: {
                    summary: 'New patient data',
                    value: {
                        patient_id: 'P1006',
                        patient_name: 'John Doe',
                        gender: 'Male',
                        date_of_birth: '1985-04-12',
                        visit_date: '2024-06-01',
                        symptoms: 'Fever and Chills',
                        diagnosis: 'Influenza',
                        medication: 'Tamiflu',
                        dosage: '75mg',
                    },
                },
                PatientUpdateExample: {
                    summary: 'Updated patient data for PUT request body',
                    value: {
                        patient_id: 'P1002',
                        patient_name: 'Jane Smith',
                        gender: 'Female',
                        date_of_birth: '1990-09-28',
                        visit_date: '2024-05-20',
                        symptoms: 'Annual Checkup',
                        diagnosis: 'Healthy',
                        medication: 'None',
                        dosage: 'N/A',
                    },
                },
                PatientUpdatedExample: {
                    summary: 'Patient record after successful update',
                    value: {
                        id: '621c7f80-cefb-47d5-b2b4-01f7c3f25b99',
                        patient_id: 'P1002',
                        patient_name: 'Jane Smith',
                        gender: 'Female',
                        date_of_birth: '1990-09-28',
                        visit_date: '2024-05-20',
                        symptoms: 'Annual Checkup',
                        diagnosis: 'Healthy',
                        medication: 'None',
                        dosage: 'N/A',
                    },
                },
                NotFoundErrorExample: {
                    summary: 'Patient not found',
                    value: {
                        error: 'No patient found with the provided ID.',
                    },
                },
                InternalServerErrorExample: {
                    summary: 'Internal server error',
                    value: {
                        error: 'An internal server error occurred.',
                    },
                },
            },
        },
    },
    apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
