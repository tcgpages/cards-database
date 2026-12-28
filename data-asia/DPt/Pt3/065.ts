import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "アブソルG LV.X" },
	illustrator: "Yusuke Ishikawa",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "アブソルG" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "やみにおくる" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンをレベルアップさせたとき、1回使える。コインを3回投げ、オモテの数ぶんのカードを、相手の山札の上からロストゾーンにおく。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ダークスラッガー" },
			damage: "30+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "のぞむなら、自分の手札を1枚トラッシュしてよい。その場合、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 677616 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677616 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [359],
	suffix: "SP",
}

export default card
