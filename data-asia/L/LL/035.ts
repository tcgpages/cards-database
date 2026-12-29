import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ&クレセリアLEGEND" },
	illustrator: "Shinji Higuchi & Noriko Takaya",
	category: "Pokemon",
	hp: 150,
	types: ["Darkness", "Psychic"],
	stage: "Basic",
	suffix: "Legend",

	attacks: [
		{
			name: { ja: "ロストクライシス" },
			damage: 100,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個、ロストゾーンにおく。このワザのダメージできぜつしたポケモンと、ついているすべてのカードは、ロストゾーンにおく。" },
		},
		{
			name: { ja: "つきのいざない" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモンにのっているダメカンを好きなだけ選び、相手のポケモンに好きなようにのせ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }, { type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668969,
				tcgplayer: 608654,
			},
		},
	],
	rarity: "LEGEND",
	dexId: [491, 488],
}

export default card
