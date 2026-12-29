import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "グライオン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "羽音を 立てずに 空を 飛ぶ。 長い 尻尾で 獲物を 捕まえ キバで 急所を 一突き。" },
	stage: "Stage1",
	evolveFrom: { ja: "グライガー" },

	attacks: [
		{
			name: { ja: "いわなだれ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを2匹選び、そのポケモンにも、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "きりさく" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563642,
				tcgplayer: 603837,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563642,
				tcgplayer: 603837,
			},
		},
	],
	rarity: "Common",
	dexId: [472],
}

export default card
