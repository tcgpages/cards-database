import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "コマタナ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "全身が 刃物の ポケモン。 戦いで 刃こぼれすると 河原の 石で 刃を とぐ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきさす" },
			damage: 10,
			cost: ["Metal"],
		},
		{
			name: { ja: "いあいぎり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564572,
				tcgplayer: 606207,
			},
		},
	],
	rarity: "None",
	dexId: [624],
}

export default card
