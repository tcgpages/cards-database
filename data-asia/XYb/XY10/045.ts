import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "バルジーナ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "空から 地上を 観察して 弱った 獲物に 襲いかかる。 骨で 着飾る 習性。" },
	stage: "Stage1",
	evolveFrom: { ja: "バルチャイ" },

	attacks: [
		{
			name: { ja: "ほねをおとす" },
			cost: ["Colorless"],
			effect: { ja: "特性を持つ相手のポケモン1匹を選び、60ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "カッターウインド" },
			damage: 80,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562987,
				tcgplayer: 602929,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562987,
				tcgplayer: 602929,
			},
		},
	],
	rarity: "Common",
	dexId: [630],
}

export default card
