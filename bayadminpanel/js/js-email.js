// Email Management JavaScript

// Sample email data
const sampleEmails = [
    {
        id: 1,
        sender: 'Sarah Mitchell',
        senderEmail: 'sarah.mitchell@company.com',
        subject: 'Weekly Project Status Report',
        preview: 'Hi Team, I hope this email finds you well. I wanted to share the weekly status update...',
        time: '10:30 AM',
        date: 'Dec 15, 2025',
        unread: true,
        starred: false,
        hasAttachment: true,
        labels: ['Work', 'Important'],
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
    },
    {
        id: 2,
        sender: 'Michael Chen',
        senderEmail: 'michael.chen@techcorp.com',
        subject: 'Q4 Budget Review Meeting',
        preview: 'Please join us for the quarterly budget review meeting scheduled for next Tuesday...',
        time: '9:15 AM',
        date: 'Dec 15, 2025',
        unread: true,
        starred: true,
        hasAttachment: false,
        labels: ['Work'],
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    {
        id: 3,
        sender: 'Emma Rodriguez',
        senderEmail: 'emma.r@designs.io',
        subject: 'New Design Mockups - Feedback Needed',
        preview: 'I have completed the initial design mockups for the mobile app redesign project...',
        time: 'Yesterday',
        date: 'Dec 14, 2025',
        unread: false,
        starred: false,
        hasAttachment: true,
        labels: ['Work', 'Projects'],
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    {
        id: 4,
        sender: 'David Park',
        senderEmail: 'david.park@startup.com',
        subject: 'Partnership Opportunity Discussion',
        preview: 'I would like to discuss a potential partnership opportunity between our companies...',
        time: 'Yesterday',
        date: 'Dec 14, 2025',
        unread: false,
        starred: false,
        hasAttachment: false,
        labels: ['Important'],
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
    },
    {
        id: 5,
        sender: 'Lisa Anderson',
        senderEmail: 'lisa@marketing.net',
        subject: 'Campaign Performance Analytics',
        preview: 'Here is the latest performance data for our recent marketing campaigns...',
        time: 'Dec 13',
        date: 'Dec 13, 2025',
        unread: false,
        starred: true,
        hasAttachment: true,
        labels: ['Work'],
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face'
    },
    {
        id: 6,
        sender: 'James Wilson',
        senderEmail: 'james.wilson@enterprise.com',
        subject: 'Server Maintenance Scheduled',
        preview: 'Please be informed that we will be conducting server maintenance this weekend...',
        time: 'Dec 13',
        date: 'Dec 13, 2025',
        unread: false,
        starred: false,
        hasAttachment: false,
        labels: ['Work'],
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face'
    },
    {
        id: 7,
        sender: 'Sophia Lee',
        senderEmail: 'sophia.lee@creative.co',
        subject: 'Invitation: Product Launch Event',
        preview: 'You are cordially invited to our upcoming product launch event on December 20th...',
        time: 'Dec 12',
        date: 'Dec 12, 2025',
        unread: true,
        starred: false,
        hasAttachment: true,
        labels: ['Personal'],
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face'
    },
    {
        id: 8,
        sender: 'Robert Taylor',
        senderEmail: 'robert.t@solutions.io',
        subject: 'Invoice #2024-1215',
        preview: 'Please find attached the invoice for services rendered in November 2025...',
        time: 'Dec 12',
        date: 'Dec 12, 2025',
        unread: false,
        starred: false,
        hasAttachment: true,
        labels: ['Important'],
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face'
    },
    {
        id: 9,
        sender: 'Amanda White',
        senderEmail: 'amanda@consulting.com',
        subject: 'Training Session Confirmation',
        preview: 'This is to confirm your registration for the upcoming training session on advanced analytics...',
        time: 'Dec 11',
        date: 'Dec 11, 2025',
        unread: false,
        starred: false,
        hasAttachment: false,
        labels: ['Work'],
        avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop&crop=face'
    },
    {
        id: 10,
        sender: 'Kevin Brown',
        senderEmail: 'kevin.brown@tech.io',
        subject: 'API Documentation Update',
        preview: 'We have updated our API documentation with new endpoints and improved examples...',
        time: 'Dec 11',
        date: 'Dec 11, 2025',
        unread: true,
        starred: true,
        hasAttachment: true,
        labels: ['Work', 'Projects'],
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    }
];

// Load emails when page loads
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('emailList')) {
        loadEmails();
    }
});

// Load emails into the list
function loadEmails() {
    const emailList = document.getElementById('emailList');
    if (!emailList) return;

    emailList.innerHTML = '';

    sampleEmails.forEach(email => {
        const emailItem = createEmailItem(email);
        emailList.appendChild(emailItem);
    });
}

// Create email item element
function createEmailItem(email) {
    const div = document.createElement('div');
    div.className = `email-item ${email.unread ? 'unread' : ''}`;
    div.onclick = () => openEmail(email.id);

    div.innerHTML = `
        <div class="email-checkbox" onclick="event.stopPropagation()">
            <input type="checkbox" class="form-check-input" id="email-${email.id}">
        </div>
        <div class="email-star ${email.starred ? 'starred' : ''}" onclick="event.stopPropagation(); toggleStar(${email.id})">
            <i class="fa-solid fa-star"></i>
        </div>
        <div class="email-sender">${email.sender}</div>
        <div class="email-content">
            <div class="email-subject">${email.subject}</div>
            <div class="email-preview">${email.preview}</div>
        </div>
        ${email.hasAttachment ? '<div class="email-attachment-icon"><i class="fa-solid fa-paperclip"></i></div>' : ''}
        <div class="email-labels-inline">
            ${email.labels.map(label => {
                const colorClass = label === 'Important' ? 'bg-danger' :
                                   label === 'Work' ? 'bg-primary' :
                                   label === 'Personal' ? 'bg-success' :
                                   'bg-warning';
                return `<span class="badge ${colorClass}">${label}</span>`;
            }).join('')}
        </div>
        <div class="email-time">${email.time}</div>
    `;

    return div;
}

// Open email detail
function openEmail(emailId) {
    Notify.info(`Opening email #${emailId}...`);
    setTimeout(() => {
        window.location.href = 'email-read.html';
    }, 500);
}

// Toggle star
function toggleStar(emailId) {
    const email = sampleEmails.find(e => e.id === emailId);
    if (email) {
        email.starred = !email.starred;
        loadEmails();
        Notify.success(email.starred ? 'Email starred!' : 'Star removed');
    }
}

// Toggle select all
function toggleSelectAll(checkbox) {
    const checkboxes = document.querySelectorAll('.email-checkbox input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = checkbox.checked);
}

// Delete selected emails
function deleteSelected() {
    const selected = Array.from(document.querySelectorAll('.email-checkbox input[type="checkbox"]:checked'));

    if (selected.length === 0) {
        Notify.warning('Please select at least one email');
        return;
    }

    Alert.delete(
        'Delete Emails?',
        `Are you sure you want to delete ${selected.length} email(s)?`,
        () => {
            Alert.loading('Deleting emails...');
            setTimeout(() => {
                Alert.close();
                Notify.success(`${selected.length} email(s) deleted successfully`);
                // Uncheck select all
                document.getElementById('selectAll').checked = false;
                // Remove checkmarks
                selected.forEach(cb => cb.checked = false);
            }, 1000);
        }
    );
}

// Mark as read
function markAsRead() {
    const selected = Array.from(document.querySelectorAll('.email-checkbox input[type="checkbox"]:checked'));

    if (selected.length === 0) {
        Notify.warning('Please select at least one email');
        return;
    }

    Notify.success(`${selected.length} email(s) marked as read`);
    selected.forEach(cb => cb.checked = false);
}

// Star selected
function starSelected() {
    const selected = Array.from(document.querySelectorAll('.email-checkbox input[type="checkbox"]:checked'));

    if (selected.length === 0) {
        Notify.warning('Please select at least one email');
        return;
    }

    Notify.success(`${selected.length} email(s) starred`);
    selected.forEach(cb => cb.checked = false);
}

// Archive selected
function archiveSelected() {
    const selected = Array.from(document.querySelectorAll('.email-checkbox input[type="checkbox"]:checked'));

    if (selected.length === 0) {
        Notify.warning('Please select at least one email');
        return;
    }

    Notify.success(`${selected.length} email(s) archived`);
    selected.forEach(cb => cb.checked = false);
}

// Refresh inbox
function refreshInbox() {
    Alert.loading('Refreshing inbox...');
    setTimeout(() => {
        Alert.close();
        loadEmails();
        Notify.success('Inbox refreshed successfully');
    }, 800);
}

// ============================================
// COMPOSE EMAIL FUNCTIONS
// ============================================

// Toggle BCC field
function toggleBcc(event) {
    event.preventDefault();
    const bccField = document.getElementById('bccField');
    if (bccField) {
        bccField.classList.toggle('d-none');
    }
}

// Send email
function sendEmail(event) {
    event.preventDefault();

    const to = document.getElementById('emailTo').value;
    const subject = document.getElementById('emailSubject').value;
    const body = document.getElementById('emailBody').value;

    Alert.loading('Sending email...');

    // Simulate sending
    setTimeout(() => {
        Alert.close();
        Alert.success('Email Sent!', 'Your email has been sent successfully', () => {
            window.location.href = 'inbox.html';
        });
    }, 1500);
}

// Save draft
function saveDraft() {
    Alert.loading('Saving draft...');
    setTimeout(() => {
        Alert.close();
        Notify.success('Draft saved successfully');
    }, 800);
}

// Discard email
function discardEmail() {
    Alert.confirm(
        'Discard Email?',
        'Are you sure you want to discard this email? All changes will be lost.',
        () => {
            window.location.href = 'inbox.html';
        }
    );
}

// Insert template
function insertTemplate(type) {
    const bodyField = document.getElementById('emailBody');
    if (!bodyField) return;

    let template = '';

    if (type === 'greeting') {
        template = 'Dear [Name],\n\nI hope this email finds you well.\n\n';
    } else if (type === 'signature') {
        template = '\n\nBest regards,\nAlex Johnson\nAdministrator\nBAY ADMIN PANEL';
    }

    bodyField.value += template;
    Notify.success('Template inserted');
}

// Schedule email
function scheduleEmail() {
    Alert.info('Schedule Email', 'Email scheduling feature coming soon!');
}

// ============================================
// READ EMAIL FUNCTIONS
// ============================================

// Reply to email
function replyEmail() {
    const replyForm = document.getElementById('replyForm');
    if (replyForm) {
        replyForm.classList.remove('d-none');
        replyForm.scrollIntoView({ behavior: 'smooth' });
    } else {
        Notify.info('Opening reply form...');
        setTimeout(() => {
            window.location.href = 'email-compose.html';
        }, 500);
    }
}

// Reply all
function replyAllEmail() {
    Notify.info('Opening reply all form...');
    setTimeout(() => {
        window.location.href = 'email-compose.html';
    }, 500);
}

// Forward email
function forwardEmail() {
    Notify.info('Opening forward form...');
    setTimeout(() => {
        window.location.href = 'email-compose.html';
    }, 500);
}

// Star email
function starEmail() {
    Notify.success('Email starred!');
}

// Archive email
function archiveEmail() {
    Alert.confirm(
        'Archive Email?',
        'Move this email to archive?',
        () => {
            Notify.success('Email archived');
            setTimeout(() => {
                window.location.href = 'inbox.html';
            }, 1000);
        }
    );
}

// Delete email
function deleteEmail() {
    Alert.delete(
        'Delete Email?',
        'Are you sure you want to delete this email?',
        () => {
            Alert.loading('Deleting email...');
            setTimeout(() => {
                Alert.close();
                Notify.success('Email deleted');
                window.location.href = 'inbox.html';
            }, 1000);
        }
    );
}

// Send reply
function sendReply(event) {
    event.preventDefault();

    Alert.loading('Sending reply...');
    setTimeout(() => {
        Alert.close();
        Alert.success('Reply Sent!', 'Your reply has been sent successfully', () => {
            window.location.href = 'inbox.html';
        });
    }, 1500);
}

// Cancel reply
function cancelReply() {
    const replyForm = document.getElementById('replyForm');
    if (replyForm) {
        replyForm.classList.add('d-none');
    }
}

// Download attachment
function downloadAttachment(filename) {
    Notify.info(`Downloading ${filename}...`);
    setTimeout(() => {
        Notify.success(`${filename} downloaded successfully`);
    }, 1500);
}
