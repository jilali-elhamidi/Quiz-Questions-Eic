import React, { useMemo, useState, useRef } from 'react'
import {
  Card, CardContent, CardMedia, Typography, Box, Stack, CssBaseline, Container, Button, Divider, AppBar, Toolbar, Avatar,
  Dialog, DialogTitle, DialogContent, DialogActions, RadioGroup, FormControlLabel, Radio, LinearProgress, FormControl, InputLabel, Select, MenuItem, TextField, CircularProgress
} from '@mui/material'
import { Grid } from '@mui/material'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { motion } from 'framer-motion'
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded'
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech'
import CodeIcon from '@mui/icons-material/Code'
import ScienceIcon from '@mui/icons-material/Science'
import EngineeringIcon from '@mui/icons-material/Engineering'
import { gsap } from 'gsap'
import Lottie from 'lottie-react'
import { QUIZ, pickOne, normalize } from './data/quizData.js'
import { getPool2 as getPool, pickMany2 as pickMany, buildOptions2 as buildOptions } from './data/quizData2.js'
const levels = [
  {
    key: 'cp1', title: 'CP1', subtitle: '1ère année',
    icon: <SchoolRoundedIcon fontSize="large" />, grad: 'linear-gradient(135deg,#7c3aed,#a78bfa)',
    desc: 'CP1: Révisez les bases scientifiques et logiques avec un mélange de questions ouvertes .'
  },
  {
    key: 'cp2', title: 'CP2', subtitle: '2ème année',
    icon: <MilitaryTechIcon fontSize="large" />, grad: 'linear-gradient(135deg,#06b6d4,#60a5fa)',
    desc: 'CP2: Consolidez vos acquis préparatoires avec une difficulté progressive régulière.'
  },
  {
    key: 'ci1-info', title: 'CI1 Informatique', subtitle: 'Informatique',
    icon: <CodeIcon fontSize="large" />, grad: 'linear-gradient(135deg,#10b981,#22d3ee)',
    desc: 'CI1 Info: Algorithmes, programmation et systèmes — focus sur le parcours Informatique.'
  },
  {
    key: 'ci1-autre', title: 'CI1 Non Informatique', subtitle: 'Autres filières',
    icon: <ScienceIcon fontSize="large" />, grad: 'linear-gradient(135deg,#f59e0b,#f97316)',
    desc: 'CI1 Non Info: Consolidez vos acquis préparatoires avec une difficulté progressive.'
  },
  {
    key: 'ci2', title: 'CI2', subtitle: '2ème année Cycle Ingénieur',
    icon: <EngineeringIcon fontSize="large" />, grad: 'linear-gradient(135deg,#ef4444,#f59e0b)',
    desc: 'CI2: Niveau avancé — approfondissements et projets d’ingénierie.'
  },
  {
    key: 'all', title: 'Tous niveaux', subtitle: 'Mix aléatoire',
    icon: <EngineeringIcon fontSize="large" />, grad: 'linear-gradient(135deg,#64748b,#94a3b8)',
    desc: 'Quiz mixant toutes les questions de tous niveaux, en une seule question ou en mode chronométré.'
  },
]

function App() {
  const theme = useMemo(
    () => createTheme({
      palette: {
        mode: 'light',
        primary: { main: '#6b21a8' },
        secondary: { main: '#f59e0b' },
        background: { default: '#f7f7fb', paper: '#ffffff' },
      },
      shape: { borderRadius: 14 },
      typography: { fontFamily: 'Inter, system-ui, Arial, sans-serif' },
    }),
    [],
  )

  // Quiz dialog state (single question)
  const [open, setOpen] = useState(false)
  const [activeLevel, setActiveLevel] = useState(null)
  const [singleQ, setSingleQ] = useState(null)
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState(null) // 'win' | 'retry' | null

  // Preview (Aperçu) dialog state
  const [previewOpen, setPreviewOpen] = useState(false)
  const [previewLevel, setPreviewLevel] = useState(null)
  const [previewFlow, setPreviewFlow] = useState([])
  const [previewShowAnswers, setPreviewShowAnswers] = useState(false)

  // Refs for GSAP animations
  const logoRef = useRef(null)
  const dialogContentRef = useRef(null)
  const [confettiJson, setConfettiJson] = useState(null)
  const cardsAnimatedRef = useRef(false)

  // Entrance animation for cards (guarded for StrictMode double-invoke)
  React.useEffect(() => {
    if (cardsAnimatedRef.current) return
    cardsAnimatedRef.current = true
    const ctx = gsap.context(() => {
      gsap.from('.card-anim', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.1,
      })
    })
    return () => ctx.revert()
  }, [])

  // Logo hover animation
  React.useEffect(() => {
    const el = logoRef.current
    if (!el) return
    const onEnter = () => {
      gsap.to(el, { scale: 1.06, rotate: 3, duration: 0.3, ease: 'power2.out' })
    }
    const onLeave = () => {
      gsap.to(el, { scale: 1, rotate: 0, duration: 0.35, ease: 'elastic.out(1, 0.6)' })
    }
    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  // Timed quiz (QCM) state
  const [timedCount, setTimedCount] = useState(10)
  const [timedSeconds, setTimedSeconds] = useState(2 * 60)
  const [timedOpen, setTimedOpen] = useState(false)
  const [timedLevel, setTimedLevel] = useState(null)
  const [timedIndex, setTimedIndex] = useState(0)
  const [timedQs, setTimedQs] = useState([]) // [{q,a,m,options:[] }]
  const [timedAnswers, setTimedAnswers] = useState({}) // idx -> option string
  const [timeLeft, setTimeLeft] = useState(2 * 60)
  const [timedDone, setTimedDone] = useState(false)
  const [timedLoading, setTimedLoading] = useState(false)

  // Timed quiz setup dialog state
  const [timedSetupOpen, setTimedSetupOpen] = useState(false)
  const [timedSetupLevel, setTimedSetupLevel] = useState(null)
  const [timedSetupPool, setTimedSetupPool] = useState('current') // 'current' | 'all'
  const [timedSetupCount, setTimedSetupCount] = useState(10)
  const [timedSetupMinutes, setTimedSetupMinutes] = useState(5)

  const handleSubmit = () => {
    if (!singleQ) return
    const isRight = normalize(answer) === normalize(singleQ.a)
    setResult(isRight ? 'win' : 'retry')
  }

  // Start a timed QCM quiz for a given levelKey with params
  const startTimedWithParams = (levelKey, count, seconds, lvlObjForTitle) => {
    const pool = getPool(levelKey)
    if (!pool.length) {
      alert('Questions non disponibles pour ce niveau pour le moment.')
      return
    }
    const picked = pickMany(levelKey, count)
    const qs = picked.map(item => ({
      q: item.q,
      a: item.a,
      m: item.m,
      options: Array.isArray(item.options) && item.options.length >= 2
        ? item.options
        : buildOptions(pool, item.a, 4),
    }))
    setTimedLevel(lvlObjForTitle)
    setTimedQs(qs)
    setTimedIndex(0)
    setTimedAnswers({})
    setTimedCount(count)
    setTimedSeconds(seconds)
    setTimeLeft(seconds)
    setTimedDone(false)
    setTimedOpen(true)
  }

  const handleStartTimed = (lvl) => {
    // Open setup with defaults for this card
    setTimedSetupLevel(lvl)
    setTimedSetupPool('current')
    setTimedSetupCount(10)
    setTimedSetupMinutes(2)
    setTimedSetupOpen(true)
  }

  const handleConfirmTimedSetup = () => {
    const levelKey = timedSetupPool === 'all' ? 'all' : timedSetupLevel?.key
    if (!levelKey) return
    const count = Math.max(1, Math.min(50, parseInt(timedSetupCount || 10, 10)))
    const seconds = Math.max(30, Math.min(60 * 60, parseInt(timedSetupMinutes || 5, 10) * 60))
    // Open dialog immediately and compute asynchronously for better UX
    setTimedSetupOpen(false)
    setTimedLoading(true)
    setTimedOpen(true)
    setTimedLevel(timedSetupLevel)
    setTimedIndex(0)
    setTimedAnswers({})
    setTimedDone(false)
    setTimedSeconds(seconds)
    setTimeLeft(seconds)
    setTimeout(() => {
      const pool = getPool(levelKey)
      if (!pool.length) {
        setTimedLoading(false)
        alert('Questions non disponibles pour ce niveau pour le moment.')
        setTimedOpen(false)
        return
      }
      const picked = pickMany(levelKey, count)
      const qs = picked.map(item => ({
        q: item.q,
        a: item.a,
        m: item.m,
        options: Array.isArray(item.options) && item.options.length >= 2
          ? item.options
          : buildOptions(pool, item.a, 4),
      }))
      setTimedQs(qs)
      setTimedLoading(false)
    }, 0)
  }

  // countdown effect
  React.useEffect(() => {
    if (!timedOpen || timedDone) return
    const id = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(id)
          setTimedDone(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [timedOpen, timedDone])

  const handlePickOption = (idx, value) => {
    setTimedAnswers(prev => ({ ...prev, [idx]: value }))
  }

  const handleTimedSubmit = () => {
    setTimedDone(true)
  }

  const timedScore = React.useMemo(() => {
    if (!timedDone) return null
    let score = 0
    for (let i = 0; i < timedQs.length; i++) {
      if (normalize(timedAnswers[i]) === normalize(timedQs[i].a)) score++
    }
    return score
  }, [timedDone, timedAnswers, timedQs])

  // Memoized option list to prevent heavy re-renders on each selection
  const OptionList = React.useMemo(() => React.memo(function OptionList({ options, value, onChange }) {
    return (
      <RadioGroup value={value} onChange={onChange}>
        {options.map((opt, i) => (
          <FormControlLabel key={i} value={opt} control={<Radio disableRipple size="small" />} label={opt} />
        ))}
      </RadioGroup>
    )
  }), [])

  const onPick = React.useCallback((e) => {
    const value = e.target.value
    React.startTransition(() => {
      setTimedAnswers(prev => ({ ...prev, [timedIndex]: value }))
    })
  }, [timedIndex])

  const currentQuestion = React.useMemo(() => (
    timedQs && timedQs[timedIndex] ? timedQs[timedIndex] : null
  ), [timedQs, timedIndex])

  const deferredAnswer = React.useDeferredValue(timedAnswers[timedIndex] ?? '')

  const handleSelect = (lvl) => {
    // Tirer une seule question aléatoire (flat array)
    const q = pickOne(lvl.key)
    if (!q) {
      alert('Questions non disponibles pour ce niveau pour le moment.')
      return
    }
    setActiveLevel(lvl)
    setSingleQ(q)
    setAnswer('')
    setResult(null)
    setOpen(true)
  }

  const handlePreview = (lvl) => {
    const q = pickOne(lvl.key)
    if (!q) {
      alert('Questions non disponibles pour ce niveau pour le moment.')
      return
    }
    setPreviewLevel(lvl)
    setPreviewFlow([q])
    setPreviewShowAnswers(false)
    setPreviewOpen(true)
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Toolbar sx={{ gap: 2 }}>
          <Box sx={{
            width: 64,
            height: 64,
            p: 0.75,
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid',
            borderColor: 'divider',
            display: 'grid',
            placeItems: 'center',
          }} ref={logoRef}>
            <Box
              component="img"
              src="/logo.png"
              alt="Logo ENSAK"
              sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
            />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}> EIC</Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{
        minHeight: '100vh',
        background: 'radial-gradient(100% 60% at 50% 0%, #ffffff 0%, #f7f7fb 60%, #f0eef7 100%)',
        py: 6,
      }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 6, lg: 8 } }}>
          <Stack spacing={2} alignItems="center" textAlign="center" sx={{ mb: 4 }}>
            <Box component={motion.div} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Typography variant="h3" fontWeight={900} color="text.primary">Bienvenue</Typography>
              <Typography variant="body1" color="text.secondary">Choisissez un niveau pour afficher une seule question aléatoire Ou Choisir un quiz chronométré.</Typography>
            </Box>
            <Divider flexItem light sx={{ width: '100%' }} />
          </Stack>

          <Grid container spacing={{ xs: 2, md: 4, lg: 5 }}>
            {levels.map((lvl, idx) => (
              <Grid size={{ xs: 12, md: (lvl.key === 'cp1' || lvl.key === 'ci1-info' || lvl.key === 'all') ? 6.4 : 5.5 }} key={lvl.key}>
                <Box className="card-anim" sx={{ height: '100%' }}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      overflow: 'hidden',
                      position: 'relative',
                      border: '1px solid',
                      borderColor: 'divider',
                      background: 'linear-gradient(180deg, #ffffff 0%, #fbfbff 100%)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                      willChange: 'transform',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 12px 24px rgba(31, 41, 55, 0.12)',
                        borderColor: 'primary.main',
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        inset: 0,
                        pointerEvents: 'none',
                        background: 'radial-gradient(120px 80px at 20% 0%, rgba(107,33,168,0.08), transparent), radial-gradient(120px 80px at 80% 0%, rgba(245,158,11,0.08), transparent)'
                      }
                    }}
                  >
                    <CardMedia 
                      component="div" 
                      sx={{ 
                        position: 'relative',
                        p: 2,
                        pb: 0,
                        minHeight: 100
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar
                          sx={{
                            width: 56,
                            height: 56,
                            color: '#fff',
                            backgroundImage: lvl.grad,
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            flexShrink: 0
                          }}
                          aria-label={`Icône de ${lvl.title}`}
                        >
                          {React.cloneElement(lvl.icon, { sx: { fontSize: 28 } })}
                        </Avatar>
                        <Box sx={{ overflow: 'hidden' }}>
                          <Typography 
                            component="div" 
                            variant="h6" 
                            fontWeight={800}
                            noWrap
                            sx={{
                              textOverflow: 'ellipsis',
                              overflow: 'hidden',
                              width: '100%',
                              fontSize: '1.1rem'
                            }}
                          >
                            {lvl.title}
                          </Typography>
                          <Typography 
                            variant="body2" 
                            color="text.secondary"
                            noWrap
                            sx={{
                              textOverflow: 'ellipsis',
                              overflow: 'hidden',
                              width: '100%'
                            }}
                          >
                            {lvl.subtitle}
                          </Typography>
                        </Box>
                      </Box>
                    </CardMedia>
                    <CardContent
                      sx={{
                        flexGrow: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        pt: 1.5,
                      }}
                    >
                      <Typography 
                        variant="body1" 
                        color="text.secondary" 
                        sx={{ 
                          flexGrow: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          mt: -0.5,
                          mb: 2
                        }}
                      >
                        {lvl.desc}
                      </Typography>
                      <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        spacing={1}
                        sx={{ width: '100%', mt: 0.5 }}
                      >
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() => handlePreview(lvl)}
                          sx={{
                            height: 50,
                            textTransform: 'uppercase',
                            fontWeight: 800,
                            letterSpacing: 0.3,
                            fontSize: '0.9rem'
                          }}
                          disableRipple
                          disableElevation
                        >
                          Démarrer
                        </Button>
                        <Button
                          fullWidth
                          variant="outlined"
                          color="warning"
                          onClick={() => handleSelect(lvl)}
                          sx={{
                            height: 50,
                            textTransform: 'uppercase',
                            fontWeight: 700,
                            letterSpacing: 0.3,
                            fontSize: '0.9rem'
                          }}
                          disableRipple
                          disableElevation
                        >
                          Aperçu
                        </Button>
                        <Button
                          fullWidth
                          variant="outlined"
                          onClick={() => handleStartTimed(lvl)}
                          sx={{
                            height: 50,
                            textTransform: 'uppercase',
                            fontWeight: 700,
                            letterSpacing: 0.3,
                            fontSize: '0.88rem',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                          disableRipple
                          disableElevation
                        >
                          Quiz chronométré
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Dialog: une seule question avec réponse */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          {activeLevel ? `${activeLevel.title}` : 'Question'}
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <Typography variant="h6">{singleQ?.q}</Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Réponse:</strong> {singleQ?.a}
            </Typography>
            {singleQ?.m && (
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                <strong>Méthode:</strong> {singleQ.m}
              </Typography>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Fermer</Button>
          {activeLevel && (
            <Button variant="contained" onClick={() => handleSelect(activeLevel)}>Nouvelle question</Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Dialog Aperçu amélioré */}
      <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>
          {previewLevel ? `${previewLevel.title} — Aperçu` : 'Aperçu'}
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2} sx={{ mb: 2 }}>
            {previewLevel && (
              <Typography variant="body2" color="text.secondary">
                Total questions: {Array.isArray(QUIZ[previewLevel.key]) ? QUIZ[previewLevel.key].length : 0}
              </Typography>
            )}
          </Stack>
          <Stack spacing={3}>
            {previewFlow.length > 0 && (
              <Box>
                <Typography variant="h6">{previewFlow[0].q}</Typography>
                {previewShowAnswers && (
                  <>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                      <strong>Réponse:</strong> {previewFlow[0].a}
                    </Typography>
                    {previewFlow[0].m && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                        <strong>Méthode:</strong> {previewFlow[0].m}
                      </Typography>
                    )}
                  </>
                )}
              </Box>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPreviewOpen(false)}>Fermer</Button>
          {previewLevel && (
            <Button variant="contained" onClick={() => { setPreviewOpen(false); handleSelect(previewLevel) }}>Démarrer</Button>
          )}        </DialogActions>
      </Dialog>

      {/* Dialog: Paramétrage Quiz chronométré */}
      <Dialog open={timedSetupOpen} onClose={() => setTimedSetupOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Paramètres du quiz chronométré</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <FormControl fullWidth>
              <InputLabel id="pool-label">Source</InputLabel>
              <Select
                labelId="pool-label"
                label="Source"
                value={timedSetupPool}
                onChange={(e) => setTimedSetupPool(e.target.value)}
              >
                <MenuItem value="current">Niveau sélectionné ({timedSetupLevel?.title || '—'})</MenuItem>
                <MenuItem value="all">Tous niveaux (mix)</MenuItem>
              </Select>
            </FormControl>
            <TextField
              type="number"
              label="Nombre de questions"
              value={timedSetupCount}
              onChange={(e) => setTimedSetupCount(e.target.value)}
              inputProps={{ min: 1, max: 50 }}
              fullWidth
            />
            <TextField
              type="number"
              label="Durée (minutes)"
              value={timedSetupMinutes}
              onChange={(e) => setTimedSetupMinutes(e.target.value)}
              inputProps={{ min: 1, max: 60 }}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTimedSetupOpen(false)}>Annuler</Button>
          <Button variant="contained" onClick={handleConfirmTimedSetup}>Commencer</Button>
        </DialogActions>
      </Dialog>

      {/* Dialog: Quiz chronométré (QCM) */}
      <Dialog open={timedOpen} onClose={() => setTimedOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>
          {timedLevel ? `${timedLevel.title} — Quiz chronométré` : 'Quiz chronométré'}
        </DialogTitle>
        <DialogContent dividers ref={dialogContentRef}>
          {timedLoading ? (
            <Box sx={{ display: 'grid', placeItems: 'center', py: 6 }}>
              <CircularProgress size={36} sx={{ mb: 1 }} />
              <Typography variant="body2" color="text.secondary">Chargement des questions…</Typography>
            </Box>
          ) : !timedDone ? (
            <>
              <Box sx={{ mb: 2 }}>
                <LinearProgress variant="determinate" value={Math.max(0, (timeLeft / timedSeconds) * 100)} />
                <Typography variant="caption" color="text.secondary">
                  Temps restant: {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                </Typography>
              </Box>
              {currentQuestion && (
                <Box>
                  <Typography variant="overline" color="text.secondary">Question {timedIndex + 1} / {timedQs.length}</Typography>
                  <Typography variant="h6" sx={{ mb: 1.5 }}>{currentQuestion.q}</Typography>
                  <OptionList
                    options={currentQuestion.options}
                    value={timedAnswers[timedIndex] ?? ''}
                    onChange={onPick}
                  />
                </Box>
              )}
            </>
          ) : (
            <Box>
              <Typography variant="h6" sx={{ mb: 1 }}>Résultat</Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>Score: {timedScore} / {timedQs.length}</Typography>
              {typeof timedScore === 'number' && (
                <Box sx={{ mb: 2, p: 1.5, borderRadius: 1, bgcolor: timedScore >= 8 ? 'success.light' : 'warning.light', color: 'text.primary' }}>
                  {timedScore >= 8
                    ? 'Félicitations ! Vous gagnez une réduction de 10 DH.'
                    : 'Bon effort ! Continuez à vous entraîner pour obtenir une récompense.'}
                </Box>
              )}
              <Stack spacing={2}>
                {timedQs.map((q, i) => (
                  <Box key={i} sx={{ p: 1.5, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                    <Typography variant="subtitle2">{i + 1}. {q.q}</Typography>
                    <Typography variant="body2" color={normalize(timedAnswers[i]) === normalize(q.a) ? 'success.main' : 'error.main'}>
                      Votre réponse: {timedAnswers[i] ?? '—'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Bonne réponse: {q.a}
                    </Typography>
                    {q.m && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                        Méthode: {q.m}
                      </Typography>
                    )}
                  </Box>
                ))}
              </Stack>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          {timedLoading ? (
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ width: '100%' }}>
              <Box sx={{ flex: 1 }} />
              <Button disabled>Chargement…</Button>
            </Stack>
          ) : !timedDone ? (
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ width: '100%' }}>
              <Box sx={{ flex: 1 }} />
              <Button disabled={timedIndex === 0} onClick={() => setTimedIndex(i => Math.max(0, i - 1))}>Précédent</Button>
              <Button disabled={timedIndex >= timedQs.length - 1} onClick={() => setTimedIndex(i => Math.min(timedQs.length - 1, i + 1))}>Suivant</Button>
              <Button variant="contained" color="primary" onClick={handleTimedSubmit}>Soumettre</Button>
            </Stack>
          ) : (
            <>
              <Button onClick={() => setTimedOpen(false)}>Fermer</Button>
              {timedLevel && (
                <Button variant="contained" onClick={() => handleStartTimed(timedLevel)}>Recommencer</Button>
              )}
            </>
          )}
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  )
}

export default App
