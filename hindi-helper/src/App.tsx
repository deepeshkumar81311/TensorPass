import { AiChatPopup } from '@tensorpass/aiconnect-react';

const SYSTEM = 'You are a study helper. Explain in simple Hindi with one example.';

export function App() {
  return (
    <main style={{ textAlign: 'center', padding: '40px' }}>
      <h1>हिंदी Study Helper</h1>
      <p>नीचे वाले बटन पर क्लिक करके सवाल पूछें।</p>
      <AiChatPopup
        system={SYSTEM}
        title="AI से पूछें"
        placeholder="अपना सवाल लिखें"
        suggestions={['प्रकाश संश्लेषण क्या है?']}
      />
    </main>
  );
}