import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ミミッキュ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "恐ろしい 姿を ボロ布で 隠し 人や 他のポケモンに 近づく 寂しがりや。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ものまね" },
			cost: ["Fairy"],
			effect: { ja: "自分の手札をすべて山札にもどして切る。その後、相手の手札の枚数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "じゃれつく" },
			damage: "20+",
			cost: ["Fairy", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージ追加。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598275,
				cardmarket: 469534,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [778],
}

export default card
