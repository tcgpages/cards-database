import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ドククラゲ" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "たたかいのとき 80ぽんの しょくしゅを すべて のばして どくの ほういもうを つくりあげる。" },
	stage: "Stage1",
	evolveFrom: { ja: "メノクラゲ" },

	attacks: [
		{
			name: { ja: "エボルブテント" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "この番に、このポケモンが「メノクラゲ」から進化していたなら、相手のバトルポケモンをどくとマヒにする。" },
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668803,
				tcgplayer: 608394,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668803 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668803,
				tcgplayer: 608475,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668803 },
		},
	],
	rarity: "Uncommon",
	dexId: [73],
}

export default card
