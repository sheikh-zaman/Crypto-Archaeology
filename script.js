// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Sample artifact database for verification demo
const artifactDatabase = {
    'ART-2024-001': {
        name: 'Ancient Roman Coin',
        era: 'Roman Empire (27 BC - 476 AD)',
        material: 'Bronze',
        authenticity: 'Verified',
        provenance: 'Excavated from Pompeii, Italy',
        blockchainHash: '0x7a3f9b2c8d1e4f6a5b9c8d7e6f5a4b3c2d1e0f',
        owner: 'Crypto-Archaeology Foundation',
        dateVerified: '2024-01-15'
    },
    'ART-2024-002': {
        name: 'Egyptian Scarab Amulet',
        era: 'New Kingdom (1550-1070 BC)',
        material: 'Faience',
        authenticity: 'Verified',
        provenance: 'Valley of the Kings, Egypt',
        blockchainHash: '0x9b5c8d2e1f4a7b6c9d8e7f6a5b4c3d2e1f0a',
        owner: 'Private Collector',
        dateVerified: '2024-02-20'
    },
    'ART-2024-003': {
        name: 'Greek Amphora',
        era: 'Classical Period (480-323 BC)',
        material: 'Terracotta',
        authenticity: 'Verified',
        provenance: 'Athens, Greece',
        blockchainHash: '0x3c6f9a2b5d8e1f4a7b0c9d8e7f6a5b4c3d2e',
        owner: 'Museum of Ancient Art',
        dateVerified: '2024-03-10'
    }
};

// Verify Artifact Function
function verifyArtifact() {
    const artifactId = document.getElementById('artifactId').value.trim().toUpperCase();
    const resultDiv = document.getElementById('verificationResult');
    
    if (!artifactId) {
        resultDiv.innerHTML = `
            <div class="result-card">
                <h4>⚠️ Error</h4>
                <p>Please enter an Artifact ID to verify.</p>
            </div>
        `;
        return;
    }
    
    // Simulate API call delay
    resultDiv.innerHTML = `
        <div class="result-card">
            <h4>🔍 Verifying...</h4>
            <p>Checking blockchain records...</p>
        </div>
    `;
    
    setTimeout(() => {
        const artifact = artifactDatabase[artifactId];
        
        if (artifact) {
            resultDiv.innerHTML = `
                <div class="result-card success">
                    <h4>✓ Artifact Verified</h4>
                    <p><strong>Name:</strong> ${artifact.name}</p>
                    <p><strong>Era:</strong> ${artifact.era}</p>
                    <p><strong>Material:</strong> ${artifact.material}</p>
                    <p><strong>Provenance:</strong> ${artifact.provenance}</p>
                    <p><strong>Authenticity Status:</strong> <span class="badge">${artifact.authenticity}</span></p>
                    <p><strong>Blockchain Hash:</strong> <code style="color: var(--blockchain-blue); font-size: 0.85rem; word-break: break-all;">${artifact.blockchainHash}</code></p>
                    <p><strong>Current Owner:</strong> ${artifact.owner}</p>
                    <p><strong>Date Verified:</strong> ${artifact.dateVerified}</p>
                </div>
            `;
        } else {
            resultDiv.innerHTML = `
                <div class="result-card">
                    <h4>❌ Artifact Not Found</h4>
                    <p>The Artifact ID <strong>${artifactId}</strong> was not found in our blockchain records.</p>
                    <p>Please verify the ID and try again, or try one of these sample IDs:</p>
                    <ul style="color: var(--papyrus); margin-top: 10px; text-align: left; display: inline-block;">
                        <li>ART-2024-001</li>
                        <li>ART-2024-002</li>
                        <li>ART-2024-003</li>
                    </ul>
                </div>
            `;
        }
    }, 1500);
}

// Generate Ownership Certificate
function generateCertificate() {
    const certificateDiv = document.getElementById('certificateDisplay');
    
    // Sample certificate data
    const certificateData = {
        artifactId: 'ART-2024-001',
        artifactName: 'Ancient Roman Coin',
        ownerName: 'John Doe',
        ownershipPercentage: '25%',
        certificateId: 'CERT-' + Date.now(),
        issueDate: new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        }),
        blockchainHash: '0x' + Math.random().toString(16).substr(2, 64)
    };
    
    certificateDiv.innerHTML = `
        <div class="certificate">
            <div class="certificate-header">
                <h3>Certificate of Ownership</h3>
                <p>Blockchain-Verified Digital Certificate</p>
            </div>
            <div class="certificate-body">
                <h4>Artifact Information</h4>
                <p><strong>Artifact ID:</strong> ${certificateData.artifactId}</p>
                <p><strong>Artifact Name:</strong> ${certificateData.artifactName}</p>
                
                <h4>Ownership Details</h4>
                <p><strong>Owner:</strong> ${certificateData.ownerName}</p>
                <p><strong>Ownership Percentage:</strong> ${certificateData.ownershipPercentage}</p>
                <p><strong>Certificate ID:</strong> ${certificateData.certificateId}</p>
                <p><strong>Issue Date:</strong> ${certificateData.issueDate}</p>
                
                <h4>Blockchain Verification</h4>
                <p><strong>Blockchain Hash:</strong></p>
                <p style="font-family: monospace; font-size: 0.85rem; word-break: break-all; color: var(--blockchain-blue);">${certificateData.blockchainHash}</p>
                
                <div class="certificate-qr">
                    <p style="margin: 0; color: var(--gold); font-weight: 600;">🔐 Verified on Blockchain</p>
                    <p style="margin: 5px 0 0 0; font-size: 0.85rem;">This certificate is permanently recorded on the blockchain</p>
                </div>
            </div>
        </div>
    `;
    
    // Scroll to certificate section
    setTimeout(() => {
        const certificateSection = document.getElementById('certificate');
        if (certificateSection) {
            certificateSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 100);
}

// Add enter key support for artifact verification
document.addEventListener('DOMContentLoaded', function() {
    const artifactInput = document.getElementById('artifactId');
    if (artifactInput) {
        artifactInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                verifyArtifact();
            }
        });
    }
});

