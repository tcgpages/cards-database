import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "コライドン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "拳で 大地を 引き裂いたと 古い 探検記に 記された ツバサノオウの 正体らしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かくごのキバ" },
			damage: "50+",
			cost: ["Fighting", "Fighting"],
			effect: { ja: "相手のバトルポケモンが「ポケモンex」なら、70ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761053 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [1007],
}

export default card
