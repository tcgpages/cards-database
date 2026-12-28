import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "黄金に 輝く 体毛と ９本の 長い 尻尾を 持つ。 １０００年は 生きると 言われる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },
	level: 32,

	attacks: [
		{
			name: { ja: "かどわかす" },
			cost: ["Fire"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "だいもんじ" },
			damage: 120,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562471,
				tcgplayer: 606136,
			},
		},
	],
	rarity: "Rare",
	dexId: [38],
}

export default card
