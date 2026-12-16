interface ParticipantFieldsProps {
  name: string;
  email: string;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
}

export function ParticipantFields({ name, email, onNameChange, onEmailChange }: ParticipantFieldsProps) {
  return (
    <>
      <label className="form-label">
        Nome completo
        <input value={name} onChange={(e) => onNameChange(e.target.value)} placeholder="Seu nome" autoComplete="name" />
      </label>
      <label className="form-label">
        E-mail
        <input type="email" value={email} onChange={(e) => onEmailChange(e.target.value)} placeholder="seuemail@email.com" autoComplete="email" />
      </label>
    </>
  );
}
