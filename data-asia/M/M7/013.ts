import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "Gemi",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "黄金に 輝く 体毛と ９本の 長い 尻尾を 持つ。 １０００年は 生きると 言われる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "まやかし" },
			effect: { ja: "自分の手札が5枚なら、このポケモンがきぜつしても、相手はサイドをとれない。" },
		},
	],

	attacks: [
		{
			name: { ja: "やきこがす" },
			damage: 40,
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735178 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [38],
}

export default card
