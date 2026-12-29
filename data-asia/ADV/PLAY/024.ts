import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "ブースター☆" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえんほうしゃ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: { tcgplayer: 613905 },
		},
	],
	rarity: "Promo",
	dexId: [136],
}

export default card
