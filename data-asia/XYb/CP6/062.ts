import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ピジョットEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "オウムがえし" },
			cost: ["Colorless"],
			effect: { ja: "前の相手の番に、このポケモンがワザのダメージを受けていたなら、そのダメージと同じダメージを、相手のバトルポケモンに与える。" },
		},
		{
			name: { ja: "フェザーランス" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562518,
				tcgplayer: 606141,
			},
		},
	],
	rarity: "Double rare",
	dexId: [18],
}

export default card
