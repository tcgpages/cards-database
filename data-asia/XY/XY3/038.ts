import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ゴチミル" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "星明りが パワーの 源。 夜になると サイコパワーで 石を 浮かべて 星の 配置を 印す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴチム" },

	attacks: [
		{
			name: { ja: "フォーチュンアイ" },
			cost: ["Colorless"],
			effect: { ja: "相手の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
		{
			name: { ja: "ひらてうち" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564093,
				tcgplayer: 603472,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564093 },
		},
	],
	rarity: "Common",
	dexId: [575],
}

export default card
