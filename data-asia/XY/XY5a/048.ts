import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ドリュウズ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "地下 １００メートルに 迷路の ような 巣穴を 作る。 地下鉄の トンネルに 穴を 開けてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "モグリュー" },

	attacks: [
		{
			name: { ja: "ドリルライナー" },
			damage: 20,
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ストレートクロー" },
			damage: "60+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーを1個選び、トラッシュしてよい。その場合、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563882,
				tcgplayer: 603663,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563882,
				tcgplayer: 603663,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [530],
}

export default card
