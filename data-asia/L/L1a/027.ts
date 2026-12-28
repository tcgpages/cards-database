import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "サニーゴ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "どんどん そだっては はえかわる あたまの さきは きれいなので たからもの として にんきがたかい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じこさいせい" },
			cost: ["Water"],
			effect: { ja: "このポケモンについている水エネルギーを1個トラッシュし、このポケモンのHPをすべて回復する。" },
		},
		{
			name: { ja: "ひっさつキャノン" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669941,
				tcgplayer: 608029,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669941,
				tcgplayer: 608100,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [222],
}

export default card
