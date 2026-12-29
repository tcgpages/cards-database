import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "テッシード" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "棘を 飛ばして 身を 守る。 狙った 方向に 飛ばすには たくさんの 訓練が 必要。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568555 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [597],
}

export default card
