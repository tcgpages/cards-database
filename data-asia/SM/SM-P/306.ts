import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "イーブイだけが とても 不安定な 遺伝子を 持っている 理由は 未だ 解明 されて いない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こうきしん" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を見る。" },
		},
		{
			name: { ja: "ころころタックル" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598383,
				cardmarket: 470089,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [133],
}

export default card
