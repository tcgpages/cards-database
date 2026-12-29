import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ダルマッカ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "寝るときは 手足を ひっこめ 体内で 燃えている ６００度の 炎も 小さくなり 落ち着くよ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568551,
				tcgplayer: 601553,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568551,
				tcgplayer: 601553,
			},
		},
	],
	rarity: "Common",
	dexId: [554],
}

export default card
