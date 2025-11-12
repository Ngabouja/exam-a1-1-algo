// ex06.js

function rankUpElo(level, isWin) {
	if (isWin === false) {
		return level - level * 0.25;
	} else {
		return level + level * 0.2;
	}
}

console.log(rankUpElo(10, false)); // 7.5
console.log(rankUpElo(5, true)); // 0.6
