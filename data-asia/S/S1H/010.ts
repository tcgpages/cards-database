import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "トサキント" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "背びれ 胸びれが 筋肉のように 発達しており 水中を ５ノットの 速さで 泳ぐ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つのでつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568456 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [118],
}

export default card
