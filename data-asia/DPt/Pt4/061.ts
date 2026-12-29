import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ミノマダム ゴミのミノ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ ゴミのミノ" },
	level: 44,

	attacks: [
		{
			name: { ja: "ミノつぶて" },
			cost: ["Metal"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。自分の場に「ミノマダム くさきのミノ」がいるなら、このワザのダメージは「40」になる。" },
		},
		{
			name: { ja: "ゴミをもる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、相手のトラッシュのカードを1枚、相手プレイヤーに見せてから、相手プレイヤーの山札の上にもどしてよい。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676211,
				tcgplayer: 607733,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676211 },
		},
	],
	rarity: "Uncommon",
	dexId: [413],
}

export default card
