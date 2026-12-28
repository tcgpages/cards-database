import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ナゲキ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "自分よりも 体の 大きな 相手を 投げたくなる 習性。 決まって ５匹で 群れを 作る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しめあげる" },
			damage: "40+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加し、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ばかぢから" },
			damage: "70+",
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、20ダメージを追加してよい。その場合、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569104,
				tcgplayer: 601513,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569104,
				tcgplayer: 601513,
			},
		},
	],
	rarity: "Common",
	dexId: [538],
}

export default card
