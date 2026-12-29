import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "こきゅうを していないので どんなところでも かつやく できると きたいされる じんこうの ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かたまる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "バージョンアップ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札の「ポリゴン2」を1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608616,
				cardmarket: 566217,
			},
		},
	],
	rarity: "Promo",
	dexId: [137],
}

export default card
