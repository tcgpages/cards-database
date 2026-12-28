import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "コライドン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "拳で 大地を 引き裂いたと 古い 探検記に 記された ツバサノオウの 正体らしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ランページファング" },
			damage: 190,
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを3個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723882,
				tcgplayer: 593337,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [1007],
}

export default card
