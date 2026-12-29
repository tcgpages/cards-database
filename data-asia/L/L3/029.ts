import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "エレブー" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "ぜんしんから つねに でんきが はなたれているため ちかづくと かみのけが さかだってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なぐる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ショックボルト" },
			damage: 60,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている雷エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668814,
				tcgplayer: 608405,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668814 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668814,
				tcgplayer: 608486,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668814 },
		},
	],
	rarity: "Uncommon",
	dexId: [125],
}

export default card
