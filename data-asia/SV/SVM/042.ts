import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "転がって 移動するので 地面が デコボコだと ショックで 爆発してしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ピッカリだま" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 801269 },
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [100],
}

export default card
