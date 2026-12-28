import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "スイクンex" },
	illustrator: "PLANETA Hiiragi",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "クリスタルブラスト" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744635,
				tcgplayer: 591884,
			},
		},
	],
	rarity: "None",
	dexId: [245],
}

export default card
