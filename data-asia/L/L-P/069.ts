import { Card } from "../../../interfaces"
import Set from "../L-P"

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
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608608,
				cardmarket: 566209,
			},
		},
	],
	rarity: "Promo",
	dexId: [125],
}

export default card
