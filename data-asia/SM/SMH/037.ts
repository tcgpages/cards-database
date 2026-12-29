import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ルクシオ" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "鋭い ツメの 先には 強い 電気が 流れており ほんの少し かするだけで 相手を気絶させる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コリンク" },

	attacks: [
		{
			name: { ja: "でんじしょうがい" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、相手は手札からグッズを出して使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564915,
				tcgplayer: 599252,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [404],
}

export default card
