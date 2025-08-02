// 烟花粒子类
class FireworkParticle {
    constructor(x, y, color, container) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.container = container;
        
        // 随机速度和角度（增加更多变化）
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 8 + 2; // 增加速度范围
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        
        // 重力和阻力（增加随机性）
        this.gravity = Math.random() * 0.1 + 0.02;
        this.friction = Math.random() * 0.05 + 0.93;
        
        // 生命周期（增加变化）
        this.life = Math.random() * 50 + 75; // 75-125
        this.decay = Math.random() * 0.06 + 0.005;
        
        // 添加大小变化
        this.size = Math.random() * 3 + 2; // 2-5px
        
        // 创建元素
        this.element = document.createElement('div');
        this.element.className = 'firework';
        this.element.style.backgroundColor = color;
        this.element.style.left = x + 'px';
        this.element.style.top = y + 'px';
        this.element.style.width = this.size + 'px';
        this.element.style.height = this.size + 'px';
        this.container.appendChild(this.element);
    }
    
    update() {
        // 更新速度和位置
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        
        this.x += this.vx;
        this.y += this.vy;
        
        // 更新生命周期
        this.life -= this.decay * 100;
        
        // 更新元素位置、透明度和大小
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
        this.element.style.opacity = this.life / 100;
        
        // 随着生命周期变化大小
        const currentSize = this.size * (this.life / 100);
        this.element.style.width = currentSize + 'px';
        this.element.style.height = currentSize + 'px';
        
        // 返回是否还活着
        return this.life > 0;
    }
    
    remove() {
        if (this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
}

// 烟花类
class Firework {
    constructor(x, y, container) {
        this.x = x;
        this.y = y;
        this.container = container;
        this.particles = [];
        
        // 随机颜色
        const colors = [
            '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffffff',
            '#ff9900', '#ff00cc', '#6600ff', '#00ccff', '#33ff00', '#ff3399', '#33ffff'
        ];
        
        // 创建粒子（增加粒子数量）
        const particleCount = Math.floor(Math.random() * 100) + 100;
        for (let i = 0; i < particleCount; i++) {
            // 为每个粒子选择随机颜色
            const color = colors[Math.floor(Math.random() * colors.length)];
            this.particles.push(new FireworkParticle(x, y, color, container));
        }
    }
    
    update() {
        // 更新所有粒子
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            if (!particle.update()) {
                particle.remove();
                this.particles.splice(i, 1);
            }
        }
        
        // 返回是否还有粒子存活
        return this.particles.length > 0;
    }
}

// 游戏状态管理类
class GameManager {
    constructor() {
        this.size = 4;
        this.grid = [];
        this.score = 0;
        this.bestScore = 0;
        this.history = [];
        this.won = false;
        this.over = false;
        this.fireworks = [];
        this.fireworksContainer = document.querySelector('.fireworks-container');
        
        // 获取DOM元素
        this.gridContainer = document.querySelector('.grid-container');
        this.tileContainer = document.querySelector('.tile-container');
        this.scoreContainer = document.querySelector('.score-value');
        this.bestContainer = document.querySelector('.best-value');
        this.messageContainer = document.querySelector('.game-message');
        this.retryButton = document.querySelector('.retry-button');
        this.keepPlayingButton = document.querySelector('.keep-playing-button');
        this.restartButton = document.querySelector('.restart-button');
        this.undoButton = document.querySelector('.undo-button');
        
        // 获取DOM元素
        this.gridContainer = document.querySelector('.grid-container');
        this.tileContainer = document.querySelector('.tile-container');
        this.scoreContainer = document.querySelector('.score-value');
        this.bestContainer = document.querySelector('.best-value');
        this.messageContainer = document.querySelector('.game-message');
        this.retryButton = document.querySelector('.retry-button');
        this.keepPlayingButton = document.querySelector('.keep-playing-button');
        this.restartButton = document.querySelector('.restart-button');
        this.undoButton = document.querySelector('.undo-button');
        
        // 绑定事件
        this.bindEvents();
        
        // 显示开场白
        this.showIntro();
    }
    
    // 显示开场白
    showIntro() {
        const introOverlay = document.querySelector('.intro-overlay');
        const container = document.querySelector('.container');
        const startButton = document.querySelector('.start-button');
        
        // 初始隐藏游戏容器
        container.style.opacity = '0';
        
        // 绑定开始按钮事件
        startButton.addEventListener('click', () => {
            // 隐藏开场白
            introOverlay.style.opacity = '0';
            introOverlay.style.visibility = 'hidden';
            
            // 显示游戏容器
            container.style.opacity = '1';
            
            // 初始化游戏
            this.init();
            
            // 创建烟花特效
            this.createFireworks();
        });
    }
    
    // 创建烟花特效
    createFireworks() {
        // 创建几轮烟花
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                this.createFirework();
            }, i * 200); // 更快的烟花爆发
        }
        
        // 持续创建烟花
        this.fireworkInterval = setInterval(() => {
            this.createFirework();
        }, 1500); // 更频繁的烟花
        
        // 8秒后停止创建烟花
        setTimeout(() => {
            clearInterval(this.fireworkInterval);
        }, 8000);
    }
    
    // 创建单个烟花
    createFirework() {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight / 2;
        const firework = new Firework(x, y, this.fireworksContainer);
        this.fireworks.push(firework);
        
        // 更新烟花动画
        this.updateFireworks();
    }
    
    // 更新烟花动画
    updateFireworks() {
        if (this.fireworks.length === 0) return;
        
        // 更新所有烟花
        for (let i = this.fireworks.length - 1; i >= 0; i--) {
            const firework = this.fireworks[i];
            if (!firework.update()) {
                this.fireworks.splice(i, 1);
            }
        }
        
        // 继续动画循环
        if (this.fireworks.length > 0) {
            requestAnimationFrame(() => this.updateFireworks());
        }
    }
    
    // 初始化游戏
    init() {
        // 初始化网格
        this.setupGrid();
        
        // 从localStorage加载最高分
        this.loadBestScore();
        
        // 添加两个初始方块
        this.addStartTiles();
        
        // 更新界面
        this.updateView();
    }
    
    // 设置网格
    setupGrid() {
        this.grid = [];
        for (let i = 0; i < this.size; i++) {
            this.grid[i] = [];
            for (let j = 0; j < this.size; j++) {
                this.grid[i][j] = null;
            }
        }
    }
    
    // 添加初始方块
    addStartTiles() {
        for (let i = 0; i < 2; i++) {
            this.addRandomTile();
        }
    }
    
    // 添加随机方块
    addRandomTile() {
        if (this.isGridFull()) return;
        
        const value = Math.random() < 0.9 ? 2 : 4;
        const emptyCells = this.getEmptyCells();
        if (emptyCells.length > 0) {
            const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.grid[randomCell.x][randomCell.y] = value;
        }
    }
    
    // 获取空单元格
    getEmptyCells() {
        const cells = [];
        for (let x = 0; x < this.size; x++) {
            for (let y = 0; y < this.size; y++) {
                if (this.grid[x][y] === null) {
                    cells.push({ x: x, y: y });
                }
            }
        }
        return cells;
    }
    
    // 检查网格是否已满
    isGridFull() {
        return this.getEmptyCells().length === 0;
    }
    
    // 保存游戏状态到历史记录
    saveState() {
        const state = {
            grid: JSON.parse(JSON.stringify(this.grid)),
            score: this.score
        };
        this.history.push(state);
        
        // 限制历史记录数量，防止内存溢出
        if (this.history.length > 50) {
            this.history.shift();
        }
    }
    
    // 撤销上一步
    undo() {
        if (this.history.length > 0) {
            const prevState = this.history.pop();
            this.grid = prevState.grid;
            this.score = prevState.score;
            this.updateView();
        }
    }
    
    // 移动方块
    move(direction) {
        // 保存当前状态
        this.saveState();
        
        // 根据方向确定遍历顺序
        let vector = this.getVector(direction);
        let traversals = this.buildTraversals(vector);
        
        let moved = false;
        
        // 遍历所有单元格
        for (let i = 0; i < traversals.x.length; i++) {
            for (let j = 0; j < traversals.y.length; j++) {
                let x = traversals.x[i];
                let y = traversals.y[j];
                let value = this.grid[x][y];
                
                if (value !== null) {
                    let positions = this.findFarthestPosition({x: x, y: y}, vector);
                    let next = this.getNextPosition(positions.farthest, vector);
                    
                    // 如果下一个位置在网格内且有相同值的方块
                    if (next && this.grid[next.x] && this.grid[next.x][next.y] === value) {
                        // 合并方块
                        let newValue = value * 2;
                        this.grid[next.x][next.y] = newValue;
                        this.grid[x][y] = null;
                        
                        // 更新分数
                        this.score += newValue;
                        
                        // 检查是否达到2048
                        if (newValue === 2048 && !this.won) {
                            this.won = true;
                            this.showMessage('恭喜胜利!');
                        }
                        
                        moved = true;
                    } else if (positions.farthest.x !== x || positions.farthest.y !== y) {
                        // 移动方块到最远位置
                        this.grid[positions.farthest.x][positions.farthest.y] = value;
                        this.grid[x][y] = null;
                        moved = true;
                    }
                }
            }
        }
        
        // 如果有移动，则添加新方块并更新界面
        if (moved) {
            this.addRandomTile();
            this.updateView();
            
            // 检查游戏是否结束
            if (this.isGameOver()) {
                this.over = true;
                this.showMessage('游戏结束!');
            }
        } else {
            // 如果没有移动，移除保存的状态
            this.history.pop();
        }
    }
    
    // 获取移动向量
    getVector(direction) {
        const map = {
            0: { x: -1, y: 0 }, // 上
            1: { x: 0, y: 1 },  // 右
            2: { x: 1, y: 0 },  // 下
            3: { x: 0, y: -1 }  // 左
        };
        return map[direction];
    }
    
    // 构建遍历顺序
    buildTraversals(vector) {
        let traversals = { x: [], y: [] };
        
        for (let i = 0; i < this.size; i++) {
            traversals.x.push(i);
            traversals.y.push(i);
        }
        
        // 确保遍历顺序与移动方向一致
        if (vector.x === 1) traversals.x = traversals.x.reverse();
        if (vector.y === 1) traversals.y = traversals.y.reverse();
        
        return traversals;
    }
    
    // 找到方块能移动到的最远位置
    findFarthestPosition(cell, vector) {
        let previous;
        
        do {
            previous = cell;
            cell = {
                x: previous.x + vector.x,
                y: previous.y + vector.y
            };
        } while (this.isWithinBounds(cell) && this.grid[cell.x][cell.y] === null);
        
        return {
            farthest: previous,
            next: cell
        };
    }
    
    // 获取下一个位置
    getNextPosition(cell, vector) {
        return {
            x: cell.x + vector.x,
            y: cell.y + vector.y
        };
    }
    
    // 检查位置是否在网格范围内
    isWithinBounds(position) {
        return position.x >= 0 && position.x < this.size &&
               position.y >= 0 && position.y < this.size;
    }
    
    // 检查游戏是否结束
    isGameOver() {
        if (!this.isGridFull()) return false;
        
        // 检查是否还能合并
        for (let x = 0; x < this.size; x++) {
            for (let y = 0; y < this.size; y++) {
                let value = this.grid[x][y];
                
                // 检查四个方向是否有可合并的方块
                for (let direction = 0; direction < 4; direction++) {
                    let vector = this.getVector(direction);
                    let nextPosition = this.getNextPosition({x: x, y: y}, vector);
                    
                    if (this.isWithinBounds(nextPosition) && 
                        this.grid[nextPosition.x][nextPosition.y] === value) {
                        return false;
                    }
                }
            }
        }
        
        return true;
    }
    
    // 更新界面
    updateView() {
        // 清空方块容器
        this.tileContainer.innerHTML = '';
        
        // 创建方块元素
        for (let x = 0; x < this.size; x++) {
            for (let y = 0; y < this.size; y++) {
                let value = this.grid[x][y];
                if (value !== null) {
                    let tileElement = document.createElement('div');
                    tileElement.classList.add('tile');
                    tileElement.classList.add('tile-' + value);
                    tileElement.textContent = value;
                    
                    // 设置位置
                    tileElement.style.left = (y * (100 / this.size) + (10 / this.size)) + '%';
                    tileElement.style.top = (x * (100 / this.size) + (10 / this.size)) + '%';
                    tileElement.style.width = (100 / this.size - 20 / this.size) + '%';
                    tileElement.style.height = (100 / this.size - 20 / this.size) + '%';
                    
                    this.tileContainer.appendChild(tileElement);
                }
            }
        }
        
        // 更新分数
        this.scoreContainer.textContent = this.score;
        
        // 更新最高分
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            this.bestContainer.textContent = this.bestScore;
            this.saveBestScore();
        }
    }
    
    // 显示消息
    showMessage(message) {
        this.messageContainer.querySelector('p').textContent = message;
        this.messageContainer.classList.add(this.won ? 'game-won' : 'game-over');
    }
    
    // 隐藏消息
    hideMessage() {
        this.messageContainer.classList.remove('game-won', 'game-over');
    }
    
    // 重新开始游戏
    restart() {
        // 重置游戏状态
        this.grid = [];
        this.score = 0;
        this.history = [];
        this.won = false;
        this.over = false;
        
        // 隐藏消息
        this.hideMessage();
        
        // 重新初始化游戏
        this.init();
    }
    
    // 继续游戏（达到2048后）
    keepPlaying() {
        this.won = false;
        this.hideMessage();
    }
    
    // 保存最高分到localStorage
    saveBestScore() {
        localStorage.setItem('2048-bestScore', this.bestScore.toString());
    }
    
    // 从localStorage加载最高分
    loadBestScore() {
        const saved = localStorage.getItem('2048-bestScore');
        if (saved !== null) {
            this.bestScore = parseInt(saved);
            this.bestContainer.textContent = this.bestScore;
        }
    }
    
    // 绑定事件
    bindEvents() {
        // 键盘事件
        document.addEventListener('keydown', (event) => {
            if (this.over || this.won && !this.keepPlayingButton) return;
            
            switch (event.key) {
                case 'ArrowUp':
                case 'w':
                case 'W':
                    event.preventDefault();
                    this.move(0);
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    event.preventDefault();
                    this.move(1);
                    break;
                case 'ArrowDown':
                case 's':
                case 'S':
                    event.preventDefault();
                    this.move(2);
                    break;
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    event.preventDefault();
                    this.move(3);
                    break;
            }
        });
        
        // 重新开始按钮
        this.retryButton.addEventListener('click', () => {
            this.restart();
        });
        
        this.restartButton.addEventListener('click', () => {
            this.restart();
        });
        
        // 继续游戏按钮
        this.keepPlayingButton.addEventListener('click', () => {
            this.keepPlaying();
        });
        
        // 撤销按钮
        this.undoButton.addEventListener('click', () => {
            this.undo();
        });
        
        // 移动端虚拟按钮
        document.querySelector('.up-button').addEventListener('click', () => {
            this.move(0);
        });
        
        document.querySelector('.right-button').addEventListener('click', () => {
            this.move(1);
        });
        
        document.querySelector('.down-button').addEventListener('click', () => {
            this.move(2);
        });
        
        document.querySelector('.left-button').addEventListener('click', () => {
            this.move(3);
        });
    }
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    new GameManager();

//每次执行后都sleep 两秒
    
});