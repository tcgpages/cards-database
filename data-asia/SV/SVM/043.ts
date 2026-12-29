import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Scav",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "電気エネルギーを 溜めこむほど 高速で 動けるようになるが そのぶん 爆発 しやすい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },

	attacks: [
		{
			name: { ja: "ピッカリだま" },
			damage: 60,
			cost: ["Lightning"],
		},
		{
			name: { ja: "ころがりタックル" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 801270 },
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [101],
}

export default card
