import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_FOOD = { x: 5, y: 5 };
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>(INITIAL_FOOD);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Use refs to avoid stale closures in event listener
  const directionRef = useRef(direction);
  const nextDirectionRef = useRef(direction);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    setGameStarted(true);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent screen scrolling when pressing arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (!gameStarted && e.key === ' ') {
        resetGame();
        return;
      }
      
      if (gameOver && e.key === ' ') {
        resetGame();
        return;
      }

      if (e.key === ' ' || e.key === 'Escape') {
        setIsPaused(prev => !prev);
        return;
      }

      const { x, y } = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y !== 1) nextDirectionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y !== -1) nextDirectionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x !== 1) nextDirectionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x !== -1) nextDirectionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, gameStarted, isPaused, generateFood]);

  useEffect(() => {
    if (gameOver || isPaused || !gameStarted) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        setDirection(nextDirectionRef.current);
        const head = prevSnake[0];
        const newHead = {
          x: head.x + nextDirectionRef.current.x,
          y: head.y + nextDirectionRef.current.y
        };

        // Wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    // Increase speed slightly based on score, maxing out at somewhat reasonable speed
    const currentSpeed = Math.max(50, BASE_SPEED - Math.floor(score / 30) * 10);
    const interval = setInterval(moveSnake, currentSpeed);

    return () => clearInterval(interval);
  }, [food, gameOver, isPaused, gameStarted, score, generateFood]);

  return (
    <div className="flex flex-col items-center">
      {/* Score Header */}
      <div className="w-full flex justify-between items-center mb-4 px-2">
        <div className="text-cyan-400 font-mono text-xl tracking-wider drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">
          SCORE: {score.toString().padStart(4, '0')}
        </div>
        {!gameStarted ? (
          <div className="text-fuchsia-400 font-mono text-sm animate-pulse">PRESS SPACE TO START</div>
        ) : isPaused ? (
          <div className="text-yellow-400 font-mono text-sm animate-pulse">PAUSED</div>
        ) : gameOver ? (
          <div className="text-red-500 font-mono text-sm animate-pulse">GAME OVER</div>
        ) : (
          <div className="text-lime-400 font-mono text-sm">PLAYING</div>
        )}
      </div>

      {/* Game Grid */}
      <div 
        className="relative bg-slate-950 border-2 border-slate-800 rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.15)] overflow-hidden"
        style={{
          width: '100%',
          maxWidth: '500px',
          aspectRatio: '1/1',
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.05) 1px, transparent 1px)',
          backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
        }}
      >
        {snake.map((segment, i) => {
          const isHead = i === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${i}`}
              className={`absolute rounded-sm transition-all duration-75 ${
                isHead 
                  ? 'bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,1)] z-10' 
                  : 'bg-cyan-600/80 shadow-[0_0_8px_rgba(8,145,178,0.5)]'
              }`}
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(segment.x / GRID_SIZE) * 100}%`,
                top: `${(segment.y / GRID_SIZE) * 100}%`
              }}
            />
          );
        })}

        <div
          className="absolute rounded-full bg-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,1)] animate-pulse"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            transform: 'scale(0.8)'
          }}
        />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center">
            <h2 className="text-4xl font-bold text-red-500 font-mono tracking-widest drop-shadow-[0_0_10px_rgba(239,68,68,0.8)] mb-4">
              GAME OVER
            </h2>
            <p className="text-cyan-400 font-mono mb-6">FINAL SCORE: {score}</p>
            <button
              onClick={resetGame}
              className="px-6 py-2 border border-cyan-400 text-cyan-400 font-mono rounded hover:bg-cyan-400/20 hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all"
            >
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>

      {/* Controls Hint */}
      <div className="mt-6 flex flex-wrap justify-center gap-6 text-slate-500 font-mono text-sm">
        <span className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700">W A S D</kbd> or 
          <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700">Arrows</kbd> to move
        </span>
        <span className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700">Space</kbd> to pause
        </span>
      </div>
    </div>
  );
}
