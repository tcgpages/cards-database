import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ジュプトル" },
	illustrator: "Kazuki Minami",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "発達した 太ももの 筋肉が 驚異的な 瞬発力と 跳躍力を 生み出すぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "キモリ" },

	attacks: [
		{
			name: { ja: "ソーラーカッター" },
			damage: 40,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735172 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [253],
}

export default card
