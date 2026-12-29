import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ドジョッチ" },
	illustrator: "Acorviart",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "２本の 長い ヒゲで 濁った 川底を 探る。 ヌルヌルした 粘膜が 体を 守っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねまわる" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735207 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [339],
}

export default card
