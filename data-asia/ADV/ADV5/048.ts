import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "チリーン" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すずのね" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "サイコブーム" },
			damage: "10×",
			cost: ["Psychic"],
			effect: { ja: "相手のエネルギー×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784056 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784056 },
		},
	],
	rarity: "Holo Rare",
	dexId: [358],
}

export default card
