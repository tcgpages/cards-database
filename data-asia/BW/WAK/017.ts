import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "エレブー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "エレブーに 雷を 貯めこませ いつでも 使えるように する 研究が 進められている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビリリパンチ" },
			damage: 30,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567919 },
		},
	],
	rarity: "None",
	dexId: [125],
}

export default card
