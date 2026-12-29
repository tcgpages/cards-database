import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "トルネロス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "雲のような エネルギー体に 下半身が 包まれている。 時速３００キロで 空を 飛ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきとばす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンをベンチポケモンと入れ替えてよい。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "たつまきなげ" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564136,
				tcgplayer: 603534,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564136 },
		},
	],
	rarity: "Uncommon",
	dexId: [641],
}

export default card
