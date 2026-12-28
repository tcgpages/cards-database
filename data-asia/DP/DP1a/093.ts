import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ヨルノズク" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "すこしの ひかりが あれば くらやみでも みわけられる とくしゅな めを もつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホーホー" },
	level: 40,

	attacks: [
		{
			name: { ja: "みとおす" },
			cost: ["Colorless"],
			effect: {
				ja: "自分の手札のカードを1枚、オモテにして自分のサイドにおく。その後、自分のサイドのウラになっているカードを1枚、手札に加える。自分のサイドがすべてオモテなら、このワザは失敗。",
			},
		},
		{
			name: { ja: "じんつうりき" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [164],
}

export default card
