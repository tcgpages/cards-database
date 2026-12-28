import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アクア団のサメハダー" },
	illustrator: "Katsura Tabata",
	category: "Pokemon",
	hp: 70,
	types: ["Water", "Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "アクア団のキバニア" },

	attacks: [
		{
			name: { ja: "いかり" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加する。" },
		},
		{
			name: { ja: "アクアスラッシュ" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "次の自分の番、自分はワザを使うことができない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784237,
				tcgplayer: 612840,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784237,
				tcgplayer: 612840,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [319],
}

export default card
