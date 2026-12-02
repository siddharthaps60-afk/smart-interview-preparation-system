import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bot, Camera, Mic, Video, Monitor, Volume2, Sparkles, AlertCircle, RotateCcw, CheckCircle2 } from 'lucide-react'
import InterviewControls from '../../components/common/InterviewControls'
import ProgressBar from '../../components/common/ProgressBar'
import { interviewAPI } from '../../services/api'
import { mockInterviewQuestions } from '../../data/mockData'

export default function MockInterviewSession() {
  const location = useLocation()
  const navigate = useNavigate()
  const config = location.state?.config || {
    type: 'technical',
    role: 'Software Engineer',
    difficulty: 'medium',
    questionCount: 5,
    duration: 20,
    options: { useResume: false, useJobDescription: false, technical: true, behavioral: true, coding: false, followUp: true },
  }
  const totalSeconds = (config.duration || 20) * 60

  const [sessionId, setSessionId] = useState(null)
  const [questions, setQuestions] = useState([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [answer, setAnswer] = useState('')

  // Speech & Voice Recording State
  const [isRecording, setIsRecording] = useState(false)
  const [recordingSeconds, setRecordingSeconds] = useState(0)
  const recognitionRef = useRef(null)
  const baseTextRef = useRef('')
  const finalizedTextRef = useRef('')
  const recordingTimerRef = useRef(null)

  // Camera State
  const [cameraOn, setCameraOn] = useState(false)
  const [isCameraLoading, setIsCameraLoading] = useState(false)
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const streamRef = useRef(null)
  const videoRef = useRef(null)

  const [timeLeft, setTimeLeft] = useState(totalSeconds)
  const [running, setRunning] = useState(true)
  const [stream, setStream] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [statusText, setStatusText] = useState('Initializing interview session...')
  const [errorMessage, setErrorMessage] = useState('')
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  useEffect(() => {
    const initializeInterview = async () => {
      try {
        const payload = {
          interview_type: config.type || 'technical',
          role: config.role || 'Software Engineer',
          experience: config.experience || 'intermediate',
          difficulty: config.difficulty || 'medium',
          question_count: config.questionCount || 5,
          duration_minutes: config.duration || 20,
          options: {
            use_resume: !!config.options?.useResume,
            use_job_description: !!config.options?.useJobDescription,
            technical: !!config.options?.technical,
            behavioral: !!config.options?.behavioral,
            coding: !!config.options?.coding,
            follow_up: !!config.options?.followUp,
          },
        }

        const { data } = await interviewAPI.create(payload)
        setSessionId(data.id)
        setQuestions(data.questions || [])
        setCurrentQuestion((data.questions || [])[0] || null)
        setStatusText('AI interviewer ready (Connected to Backend)')
        setIsDemoMode(false)
      } catch (error) {
        // Graceful fallback to demo mode
        setIsDemoMode(true)
        const fallbackQs = mockInterviewQuestions.slice(0, config.questionCount || 5).map((q, i) => ({
          id: `demo-${q.id || i + 1}`,
          question: q.question,
          category: q.category || 'Technical',
          difficulty: q.difficulty || config.difficulty || 'medium',
          order: i,
        }))
        setQuestions(fallbackQs)
        setCurrentQuestion(fallbackQs[0] || null)
        setStatusText('Demo Practice Mode (FastAPI offline/disconnected)')
      }
    }

    initializeInterview()
  }, [])

  // Global cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current)
        recordingTimerRef.current = null
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop()
        } catch (e) {}
        recognitionRef.current = null
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  // Synchronize stream with video element whenever camera is active
  useEffect(() => {
    if (cameraOn && stream && videoRef.current) {
      if (videoRef.current.srcObject !== stream) {
        videoRef.current.srcObject = stream
      }
      videoRef.current.muted = true
      videoRef.current.playsInline = true
      videoRef.current.play().then(() => {
        setIsCameraActive(true)
      }).catch((err) => {
        console.warn('Video play error handled:', err)
        if (stream.getVideoTracks().some(t => t.readyState === 'live')) {
          setIsCameraActive(true)
        }
      })
    }
  }, [cameraOn, stream])

  const progress = questions.length ? ((currentIdx + 1) / Math.max(questions.length, 1)) * 100 : 0

  // ─── Camera Management ────────────────────────────────────────────────────────
  const startCamera = async () => {
    setIsCameraLoading(true)
    setCameraError('')
    setIsCameraActive(false)

    // Stop any existing stream tracks first
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }

    try {
      if (!navigator?.mediaDevices?.getUserMedia) {
        throw new Error('Webcam API is not supported in this browser.')
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user',
        },
        audio: false,
      })

      streamRef.current = mediaStream
      setStream(mediaStream)
      setCameraOn(true)

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
        videoRef.current.muted = true
        videoRef.current.playsInline = true
        try {
          await videoRef.current.play()
          setIsCameraActive(true)
        } catch (playErr) {
          console.warn('Video play interrupted:', playErr)
          if (mediaStream.getVideoTracks().some((t) => t.readyState === 'live')) {
            setIsCameraActive(true)
          }
        }
      }
    } catch (err) {
      console.error('Camera initialization failed:', err)
      setCameraOn(false)
      setIsCameraActive(false)
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setCameraError('Camera access denied. Please click the camera icon in your browser address bar to allow permissions, then retry.')
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setCameraError('No webcam device was found. Please plug in or connect a camera and try again.')
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        setCameraError('Camera is already in use by another application. Please close other video apps and retry.')
      } else if (err.name === 'OverconstrainedError') {
        setCameraError('Camera resolution constraints could not be satisfied by your video hardware.')
      } else {
        setCameraError(err.message || 'Unable to access camera. Please check device permissions.')
      }
    } finally {
      setIsCameraLoading(false)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setStream(null)
    setCameraOn(false)
    setIsCameraActive(false)
    setCameraError('')
  }

  const toggleCamera = () => {
    if (cameraOn || streamRef.current) {
      stopCamera()
    } else {
      startCamera()
    }
  }

  // ─── Speech Recognition (Voice Input) ────────────────────────────────────────
  const stopRecording = () => {
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current)
      recordingTimerRef.current = null
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (e) {
        // Recognition already terminated
      }
      recognitionRef.current = null
    }

    setIsRecording(false)
    setStatusText('Voice recording saved')
  }

  const startRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setErrorMessage('Speech recognition is not supported in this browser. Please type your answer or use Google Chrome.')
      return
    }

    // Stop any existing instance to ensure exactly one active session
    stopRecording()

    try {
      const recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = 'en-US'
      recognition.maxAlternatives = 1

      // Snapshot previously typed or transcribed answer as the immutable base
      baseTextRef.current = answer.trim()
      finalizedTextRef.current = ''
      setRecordingSeconds(0)
      setErrorMessage('')
      setStatusText('Listening to your voice...')

      recognition.onstart = () => {
        setIsRecording(true)
        if (recordingTimerRef.current) clearInterval(recordingTimerRef.current)
        recordingTimerRef.current = setInterval(() => {
          setRecordingSeconds((prev) => prev + 1)
        }, 1000)
      }

      recognition.onresult = (event) => {
        let interimText = ''

        // Process ONLY newly recognized segments starting from event.resultIndex
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const item = event.results[i]
          const chunk = item[0]?.transcript || ''

          if (item.isFinal) {
            const clean = chunk.trim()
            if (clean) {
              finalizedTextRef.current = finalizedTextRef.current
                ? `${finalizedTextRef.current} ${clean}`
                : clean
            }
          } else {
            interimText += chunk
          }
        }

        // Assemble total answer cleanly: base (typed) + finalized speech + current interim speech
        const pieces = []
        if (baseTextRef.current) pieces.push(baseTextRef.current)
        if (finalizedTextRef.current) pieces.push(finalizedTextRef.current)
        if (interimText.trim()) pieces.push(interimText.trim())

        setAnswer(pieces.join(' ').trim())
      }

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error)
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setErrorMessage('Microphone permission blocked. Please allow microphone permissions in your browser.')
          stopRecording()
        } else if (event.error === 'no-speech') {
          setStatusText('Listening... (Speak clearly into your microphone)')
        } else if (event.error === 'network') {
          setErrorMessage('Speech recognition network error. You can continue typing.')
          stopRecording()
        } else {
          setErrorMessage(`Speech recognition error (${event.error}). You can continue typing.`)
          stopRecording()
        }
      }

      recognition.onend = () => {
        if (recordingTimerRef.current) {
          clearInterval(recordingTimerRef.current)
          recordingTimerRef.current = null
        }
        setIsRecording(false)
        recognitionRef.current = null
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch (err) {
      console.error('Failed to start speech recognition:', err)
      setErrorMessage('Could not initialize speech recognition. Please type your answer.')
      setIsRecording(false)
    }
  }

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording()
    } else {
      startRecording()
    }
  }

  const speakQuestion = (text) => {
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.95
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleSubmit = async () => {
    if (!currentQuestion || isProcessing) return
    // Cleanly stop any voice recording session in progress
    if (isRecording) {
      stopRecording()
    }

    const trimmed = answer.trim()
    if (!trimmed) {
      setErrorMessage('Please type or dictate a valid answer before submitting.')
      return
    }

    setIsProcessing(true)
    setErrorMessage('')
    setStatusText('Evaluating answer with AI...')

    if (isDemoMode || !sessionId) {
      setTimeout(() => {
        setIsProcessing(false)
        if (currentIdx < questions.length - 1) {
          const nextIdx = currentIdx + 1
          setCurrentIdx(nextIdx)
          setCurrentQuestion(questions[nextIdx])
          setAnswer('')
          baseTextRef.current = ''
          finalizedTextRef.current = ''
          setStatusText('Next question ready')
        } else {
          navigate('/mock-interview/result')
        }
      }, 700)
      return
    }

    try {
      const response = await interviewAPI.submitAnswer(sessionId, currentQuestion.id, trimmed)
      const nextQuestion = response?.data?.next_question

      if (nextQuestion && currentIdx < questions.length - 1) {
        const followUpQuestion = {
          id: `follow-up-${Date.now()}`,
          question: nextQuestion,
          category: response?.data?.next_question_category || 'Adaptive Follow-up',
          difficulty: config.difficulty,
        }

        setQuestions((prev) => [...prev, followUpQuestion])
        setCurrentQuestion(followUpQuestion)
        setCurrentIdx((prev) => prev + 1)
        setAnswer('')
        baseTextRef.current = ''
        finalizedTextRef.current = ''
        setStatusText('Adaptive follow-up question ready')
      } else if (currentIdx < questions.length - 1) {
        const nextIdx = currentIdx + 1
        setCurrentIdx(nextIdx)
        setCurrentQuestion(questions[nextIdx])
        setAnswer('')
        baseTextRef.current = ''
        finalizedTextRef.current = ''
        setStatusText('Next question ready')
      } else {
        const result = await interviewAPI.complete(sessionId)
        navigate('/mock-interview/result', { state: { result: result.data, interviewId: sessionId } })
      }
    } catch (error) {
      const detail = error.response?.data?.detail || 'Answer evaluation failed. Please check your network and try submitting again.'
      setErrorMessage(detail)
      setStatusText('Evaluation failed — retry available')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSkip = async () => {
    if (!currentQuestion || isProcessing) return
    if (isRecording) {
      stopRecording()
    }

    setIsProcessing(true)
    setStatusText('Skipping question...')
    setErrorMessage('')

    if (sessionId && !isDemoMode) {
      try {
        await interviewAPI.skipQuestion(sessionId, currentQuestion.id)
      } catch (err) {
        // Continue smoothly even if backend skip returns error
      }
    }

    setAnswer('')
    baseTextRef.current = ''
    finalizedTextRef.current = ''
    setIsProcessing(false)
    if (currentIdx < questions.length - 1) {
      const nextIdx = currentIdx + 1
      setCurrentIdx(nextIdx)
      setCurrentQuestion(questions[nextIdx])
      setStatusText('Next question ready')
    } else {
      endInterview()
    }
  }

  const handleRepeat = () => {
    if (currentQuestion?.question) {
      speakQuestion(currentQuestion.question)
    }
  }

  const endInterview = async () => {
    stopRecording()
    stopCamera()
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()

    if (sessionId && !isDemoMode) {
      try {
        const result = await interviewAPI.complete(sessionId)
        navigate('/mock-interview/result', { state: { result: result.data, interviewId: sessionId } })
        return
      } catch (error) {
        navigate('/mock-interview/result')
        return
      }
    }
    navigate('/mock-interview/result')
  }

  useEffect(() => {
    if (!running) return
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          setRunning(false)
          endInterview()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [running, sessionId, isDemoMode])

  const formatTime = (s) => {
    const minutes = Math.floor(s / 60)
    const seconds = s % 60
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  const formatRecordingTime = (s) => {
    const minutes = Math.floor(s / 60)
    const seconds = s % 60
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">AI Mock Interview Session</h1>
            {isDemoMode ? (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-warning-100 text-warning-700 dark:bg-warning-900/40 dark:text-warning-400">
                Demo Practice
              </span>
            ) : (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse" /> Live AI
              </span>
            )}
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{config.role} · {config.difficulty} Level</p>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-lg ${
          timeLeft <= 60 ? 'bg-error-100 dark:bg-error-900/40 text-error-600 dark:text-error-400 animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
        }`}>
          <span className="text-sm font-sans font-normal text-slate-400">Time:</span>
          {formatTime(timeLeft)}
        </div>
      </div>

      <ProgressBar value={progress || 10} color="primary" size="md" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Left Column: AI Interviewer & Question Info */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-sm">AI Interviewer</p>
                <p className="text-xs text-slate-400">
                  Question {Math.min(currentIdx + 1, Math.max(questions.length, 1))} of {Math.max(questions.length, 1)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mb-2">
              {Array.from({ length: Math.max(questions.length, 1) }).map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    i <= currentIdx ? 'bg-primary-500' : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50 relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400">Current Question</span>
              <button
                onClick={handleRepeat}
                className="text-xs flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:underline"
                title="Read question aloud"
              >
                <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'animate-bounce text-accent-500' : ''}`} />
                Read Aloud
              </button>
            </div>
            <p className="text-sm font-medium text-slate-900 dark:text-white leading-relaxed">
              {currentQuestion?.question || 'Generating your interview question...'}
            </p>
            {currentQuestion?.category && (
              <span className="inline-block mt-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400">
                {currentQuestion.category}
              </span>
            )}
          </div>
        </div>

        {/* Middle Column: Camera & Answer Area */}
        <div className="lg:col-span-2 space-y-4">
          {/* Live Camera Preview */}
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700/50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Camera Preview</span>
                <span className="text-[11px] text-slate-400">(Optional)</span>
              </div>
              <button
                onClick={toggleCamera}
                disabled={isCameraLoading}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 disabled:opacity-50 ${
                  cameraOn ? 'bg-error-100 dark:bg-error-900/40 text-error-600 dark:text-error-400 hover:bg-error-200' : 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 hover:bg-primary-200'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                {isCameraLoading ? 'Connecting...' : cameraOn ? 'Turn Off' : 'Turn On'}
              </button>
            </div>

            <div className="relative aspect-video bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
              {/* Always mounted video element ensures videoRef is valid when stream is attached */}
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                onLoadedMetadata={() => {
                  if (videoRef.current) {
                    videoRef.current.play().catch(() => {})
                    setIsCameraActive(true)
                  }
                }}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  cameraOn && isCameraActive ? 'opacity-100 block' : 'opacity-0 hidden'
                }`}
              />

              {/* Camera Loading State */}
              {isCameraLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 text-white p-4">
                  <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mb-2" />
                  <p className="text-xs font-medium text-slate-300">Initializing camera feed...</p>
                </div>
              )}

              {/* Camera Error State with Retry */}
              {!isCameraLoading && cameraError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 text-center p-4 z-10">
                  <AlertCircle className="w-8 h-8 text-error-400 mx-auto mb-2" />
                  <p className="text-xs text-error-300 max-w-xs mb-3">{cameraError}</p>
                  <button
                    onClick={startCamera}
                    className="px-3 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition-all active:scale-95 flex items-center gap-1.5 shadow"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retry Camera
                  </button>
                </div>
              )}

              {/* Camera Idle / Off State */}
              {!isCameraLoading && !cameraError && (!cameraOn || !isCameraActive) && (
                <div className="text-center p-4">
                  <Camera className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                  <p className="text-xs text-slate-400 mb-2">Camera preview is optional for practice</p>
                  <button
                    onClick={startCamera}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-all inline-flex items-center gap-1.5 active:scale-95"
                  >
                    <Camera className="w-3.5 h-3.5" /> Enable Webcam
                  </button>
                </div>
              )}

              {/* Live Voice Recording Overlay Badge */}
              {isRecording && (
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-500 text-white text-xs font-semibold animate-pulse shadow-md z-20">
                  <span className="w-2 h-2 bg-white rounded-full" />
                  <span>REC {formatRecordingTime(recordingSeconds)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Answer Box */}
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Your Answer</label>
              <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                {isProcessing && <span className="w-2 h-2 rounded-full bg-primary-500 animate-ping" />}
                {statusText}
              </span>
            </div>
            <textarea
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value)
                baseTextRef.current = e.target.value.trim()
              }}
              placeholder="Type your answer here or click the microphone to transcribe your voice in real time..."
              className="w-full min-h-[140px] p-3 text-sm rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 resize-y"
            />
            {errorMessage && <p className="mt-2 text-xs text-error-500">{errorMessage}</p>}
            <p className="mt-2 text-xs text-slate-400">
              Tip: Structure your response with technical fundamentals, trade-offs, and concrete project examples.
            </p>
          </div>

          <InterviewControls
            isRecording={isRecording}
            recordingTime={recordingSeconds}
            onStartRecording={toggleRecording}
            onStopRecording={toggleRecording}
            onSubmit={handleSubmit}
            onSkip={handleSkip}
            onRepeat={handleRepeat}
            onEnd={endInterview}
            disabled={!currentQuestion || isProcessing}
            canSubmit={!!answer.trim()}
            isSubmitting={isProcessing}
          />
        </div>

        {/* Right Column: Interview Meta & Guidelines */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Interview Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Type</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200 capitalize">{config.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Role</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">{config.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Difficulty</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200 capitalize">{config.difficulty}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Questions</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">{Math.max(questions.length, 1)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Duration</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">{config.duration} min</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Device Status</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-400"><Camera className="w-4 h-4" /> Camera</span>
                <span className={`font-semibold ${
                  isCameraLoading
                    ? 'text-warning-500 animate-pulse'
                    : cameraError
                    ? 'text-error-500'
                    : cameraOn && isCameraActive
                    ? 'text-accent-500'
                    : 'text-slate-400'
                }`}>
                  {isCameraLoading ? 'Starting...' : cameraError ? 'Error' : cameraOn && isCameraActive ? 'Active' : 'Off'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-400"><Mic className="w-4 h-4" /> Microphone</span>
                <span className={`font-semibold ${isRecording ? 'text-error-500 animate-pulse' : 'text-slate-400'}`}>
                  {isRecording ? `Recording (${formatRecordingTime(recordingSeconds)})` : 'Ready'}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl p-4 border border-primary-200 dark:border-primary-800/50">
            <div className="flex items-center gap-2 mb-2">
              <Monitor className="w-4 h-4 text-primary-500" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Interview Guidelines</span>
            </div>
            <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
              <li>• Use voice recognition or typing freely</li>
              <li>• State your reasoning clearly and concisely</li>
              <li>• Highlight architecture & scalability considerations</li>
              <li>• Click "Read Aloud" to repeat the interviewer's question</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
