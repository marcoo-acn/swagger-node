import express from 'express';
const router = express.Router();

import { createNewPatient, getAllPatients, getPatientById, upadatePatient, deletePatient } from '../services/patientService.js';

/**
 * @swagger
 * /patients:
 *   get:
 *     summary: Retrieve all patients
 *     description: Returns a complete list of all patient records stored in the system.
 *     tags: [Patients]
 *     responses:
 *       200:
 *         description: A list of all patient records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Patient'
 *             examples:
 *               patientList:
 *                 $ref: '#/components/examples/PatientListExample'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               internalServerError:
 *                 $ref: '#/components/examples/InternalServerErrorExample'
 */
router.get('/patients', async (req,res, next) => {
    try {
        const patients = await getAllPatients();
        res.status(200).json(patients);
    } catch(error){
        next(error);
    }
});

/**
 * @swagger
 * /patients/{id}:
 *   get:
 *     summary: Retrieve a patient by ID
 *     description: Returns a single patient record matching the provided UUID.
 *     tags: [Patients]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The patient's unique UUID
 *         example: 621c7f80-cefb-47d5-b2b4-01f7c3f25b99
 *     responses:
 *       200:
 *         description: The requested patient record
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Patient'
 *             examples:
 *               patient:
 *                 $ref: '#/components/examples/PatientExample'
 *       404:
 *         description: No patient exists with the given ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               notFound:
 *                 $ref: '#/components/examples/NotFoundErrorExample'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               internalServerError:
 *                 $ref: '#/components/examples/InternalServerErrorExample'
 */
router.get('/patients/:id', async (req,res, next) => {
    try {
        const patient = await getPatientById(req.params.id);
        res.status(200).json(patient);
    } catch(error){
        next(error);
    }
});

/**
 * @swagger
 * /patients:
 *   post:
 *     summary: Create a new patient
 *     description: Creates a new patient record. A UUID is auto-generated and returned as the `id` field.
 *     tags: [Patients]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PatientInput'
 *           examples:
 *             newPatient:
 *               $ref: '#/components/examples/PatientInputExample'
 *     responses:
 *       201:
 *         description: Patient created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Patient'
 *             examples:
 *               createdPatient:
 *                 $ref: '#/components/examples/PatientExample'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               internalServerError:
 *                 $ref: '#/components/examples/InternalServerErrorExample'
 */
router.post('/patients', async (req, res, next) => {
    try {
        const patient = await createNewPatient(req.body);
        res.status(201).json(patient);
    } catch(error){
        next(error);
    }
});

/**
 * @swagger
 * /patients/{id}:
 *   put:
 *     summary: Update an existing patient
 *     description: Merges the provided fields into an existing patient record. The `id` is preserved from the path parameter.
 *     tags: [Patients]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The patient's unique UUID
 *         example: 621c7f80-cefb-47d5-b2b4-01f7c3f25b99
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PatientInput'
 *           examples:
 *             updatePatient:
 *               $ref: '#/components/examples/PatientUpdateExample'
 *     responses:
 *       200:
 *         description: Patient updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Patient'
 *             examples:
 *               updatedPatient:
 *                 $ref: '#/components/examples/PatientUpdatedExample'
 *       404:
 *         description: No patient exists with the given ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               notFound:
 *                 $ref: '#/components/examples/NotFoundErrorExample'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               internalServerError:
 *                 $ref: '#/components/examples/InternalServerErrorExample'
 */
router.put('/patients/:id', async (req, res, next) => {
    try {
        const updatedPatient = await upadatePatient(req.params.id, req.body);
        res.status(200).json(updatedPatient);
    } catch(error) {
        next(error);
    }
});

/**
 * @swagger
 * /patients/{id}:
 *   delete:
 *     summary: Delete a patient
 *     description: Permanently removes the patient record with the given ID from the system.
 *     tags: [Patients]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The patient's unique UUID
 *         example: 621c7f80-cefb-47d5-b2b4-01f7c3f25b99
 *     responses:
 *       204:
 *         description: Patient deleted successfully — no content returned
 *       404:
 *         description: No patient exists with the given ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               notFound:
 *                 $ref: '#/components/examples/NotFoundErrorExample'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               internalServerError:
 *                 $ref: '#/components/examples/InternalServerErrorExample'
 */
router.delete('/patients/:id', async (req, res, next) => {
    try {
        await deletePatient(req.params.id);
        res.status(204).end();
    } catch(error) {
        next(error);
    }
});

export default router;