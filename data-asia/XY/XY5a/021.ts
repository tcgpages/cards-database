import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "バクーダEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ローリングアタック" },
			damage: "30+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "ばくふんしゃ" },
			damage: "50×",
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "自分の場のポケモンについている炎エネルギーを好きなだけトラッシュし、トラッシュした枚数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563855,
				tcgplayer: 603655,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563855,
				tcgplayer: 603655,
			},
		},
	],
	rarity: "Double rare",
	dexId: [323],
}

export default card
