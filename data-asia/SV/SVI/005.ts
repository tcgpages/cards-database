import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ノノクラゲ" },
	illustrator: "Tetsu Kayama",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "じめじめした 森の中で 暮らす。 剥がれ落ちた 体の ヒラヒラは 歯ごたえがあって とても 美味しい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "ひっぱたく" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761025 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [948],
}

export default card
