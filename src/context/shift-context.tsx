
import React, {
  createContext,
  useContext,
  useState,
} from 'react';

type ShiftContextType = {
  joinedShifts: number[];
  toggleSignup: (shiftId: number) => void;
  getVolunteersNeeded: (shiftId: number) => number;
  getVolunteerCount: (shiftId: number) => number;
  getRequiredVolunteers: (shiftId: number) => number;
};

const ShiftContext = createContext<ShiftContextType | undefined>(
  undefined
);


const initialShiftData: Record<
  number,
  { required: number; alreadySignedUp: number }
> = {
  1: { required: 3, alreadySignedUp: 2 },
  2: { required: 3, alreadySignedUp: 1 },
  3: { required: 4, alreadySignedUp: 2 },
  4: { required: 1, alreadySignedUp: 0 },
  5: { required: 2, alreadySignedUp: 0 },
};

export function ShiftProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [joinedShifts, setJoinedShifts] = useState<number[]>([]);

  const toggleSignup = (shiftId: number) => {
    setJoinedShifts((current) => {
      
      if (current.includes(shiftId)) {
        return current.filter((id) => id !== shiftId);
      }

      const shift = initialShiftData[shiftId];

      if (!shift) {
        return current;
      }

      
      if (shift.alreadySignedUp >= shift.required) {
        return current;
      }

      return [...current, shiftId];
    });
  };

  const getVolunteerCount = (shiftId: number) => {
    const initial = initialShiftData[shiftId];

    if (!initial) return 0;

    return (
      initial.alreadySignedUp +
      (joinedShifts.includes(shiftId) ? 1 : 0)
    );
  };

  const getRequiredVolunteers = (shiftId: number) => {
    return initialShiftData[shiftId]?.required ?? 0;
  };

  const getVolunteersNeeded = (shiftId: number) => {
    return Math.max(
      0,
      getRequiredVolunteers(shiftId) - getVolunteerCount(shiftId)
    );
  };

  return (
    <ShiftContext.Provider
      value={{
        joinedShifts,
        toggleSignup,
        getVolunteersNeeded,
        getVolunteerCount,
        getRequiredVolunteers,
      }}
    >
      {children}
    </ShiftContext.Provider>
  );
}

export function useShiftContext() {
  const context = useContext(ShiftContext);

  if (!context) {
    throw new Error(
      'useShiftContext must be used inside ShiftProvider'
    );
  }

  return context;
}
