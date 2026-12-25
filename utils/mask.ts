// Hide the IC number before sending, only keep the last 4 digits
export const maskKadPengenalan = (kadPengenalan: string) => {
  return '********' + kadPengenalan.slice(-4);
};
