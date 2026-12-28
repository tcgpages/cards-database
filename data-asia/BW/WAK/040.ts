import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "コバルオン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "鋼の 心と 体を 持つ。 人が ポケモンを 傷つけたとき 仲間とともに 人を こらしめた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メタルクロー" },
			damage: 50,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567942 },
		},
	],
	rarity: "None",
	dexId: [638],
}

export default card
