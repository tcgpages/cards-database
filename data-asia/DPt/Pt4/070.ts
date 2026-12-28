import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "コモルー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "タツベイ" },
	level: 34,

	attacks: [
		{
			name: { ja: "まるまる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージを受けない。" },
		},
		{
			name: { ja: "ドラゴンバンプ" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分に炎の基本エネルギーと水の基本エネルギーがついているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676220,
				tcgplayer: 607718,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676220 },
		},
	],
	rarity: "Uncommon",
	dexId: [372],
}

export default card
