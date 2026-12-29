import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ドサイドンLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 170,
	types: ["Fighting"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ドサイドン" },
	level: "X",

	attacks: [
		{
			name: { ja: "ハードクラッシュ" },
			damage: "50×",
			cost: [],
			effect: { ja: "自分の山札のカードを上から5枚トラッシュし、その中のエネルギーの枚数×50ダメージ。" },
		},
		{
			name: { ja: "なげあげる" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分のトラッシュの闘エネルギーをすべて、相手プレイヤーに見せてから、山札にもどす。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698498,
				tcgplayer: 606925,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698498,
				tcgplayer: 606925,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [464],
}

export default card
