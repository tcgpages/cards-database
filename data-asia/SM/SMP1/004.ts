import { Card } from "../../../interfaces"
import Set from "../SMP1"

const card: Card = {
	set: Set,
	name: { ja: "サメハダー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "時速 １２０キロで 獲物を 追い 鉄をも 砕く キバで 仕留める。 通称 海のギャング。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバニア" },

	attacks: [
		{
			name: { ja: "ジェットヘッド" },
			damage: 70,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565125 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [319],
}

export default card
