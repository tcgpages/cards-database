import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "オドリドリ" },
	illustrator: "Taira Akitsu",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "やまぶきのミツを 吸った 姿。 軽快な ステップで 相手に 近寄り 電撃パンチで KO。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かんげいダンス" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を見て、その中からたねポケモンを3枚まで選び、相手のベンチに出す。" },
		},
		{
			name: { ja: "バチバチ" },
			damage: 30,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735187 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [741],
}

export default card
