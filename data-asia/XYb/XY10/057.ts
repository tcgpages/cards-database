import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "カビが 生えていても 腐っていても 大丈夫。 カビゴンの 胃袋は なんでも 消化できるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねがえり" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザは、このポケモンがねむりでも使える。このポケモンがねむりなら、90ダメージを追加。" },
		},
		{
			name: { ja: "のみこむ" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562999,
				tcgplayer: 602941,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562999 },
		},
	],
	rarity: "Common",
	dexId: [143],
}

export default card
