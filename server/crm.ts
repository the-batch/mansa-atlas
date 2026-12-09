import type { ParticipantDetails } from '../src/types/participant.js';

const crmLeadCaptureUrl = 'https://crm.mansacapital.com/api/v1/LeadCapture/448f97e9312246cb5e3670ab55f0ca23';

export function captureLeadInCrm(participant: ParticipantDetails) {
    return fetch(crmLeadCaptureUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            firstName: participant.firstName,
            lastName: participant.lastName,
            emailAddress: participant.email,
            phoneNumber: participant.phone
        })
    });
}
