import { Box, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { PASSWORD_RULES } from '../utils/password';

/** Shows which password rules are met so far. */
const PasswordChecklist = ({ password }: { password: string }) => (
  <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
    {PASSWORD_RULES.map((rule) => {
      const passed = rule.test(password);
      const Icon = passed ? CheckCircleIcon : RadioButtonUncheckedIcon;
      return (
        <Box
          component="li"
          key={rule.label}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            color: passed ? 'success.main' : 'text.secondary',
          }}
        >
          <Icon sx={{ fontSize: 16 }} titleAccess={passed ? 'Done' : 'Needed'} />
          <Typography variant="body2">{rule.label}</Typography>
        </Box>
      );
    })}
  </Box>
);

export default PasswordChecklist;
