import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "デデンネ" },
	illustrator: "zig",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "体が 小さく 発電器官が 未熟なので 人家の 電気を 尻尾で 吸い取り 充電する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エネかじり" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801293,
				tcgplayer: 630205,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [702],
}

export default card
