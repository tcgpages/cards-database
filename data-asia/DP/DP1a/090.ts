import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ゴンベ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "1にち 1かい たいじゅうと おなじ りょうの エサを いっきに たべる。ほとんど かまずに まるのみ。" },
	stage: "Basic",
	level: 8,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「カビゴン」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "りょうてでなげる" },
			damage: "30×",
			cost: ["Colorless"],
			effect: { ja: "自分の手札を2枚トラッシュしなければ、このワザは失敗。コインを2回投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [446],
}

export default card
