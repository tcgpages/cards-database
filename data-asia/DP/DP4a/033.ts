import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツー" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "ミュウの いでんしを くみかえて うみだされた。ポケモンで いちばん きょうぼうな こころを もつという。" },
	stage: "Basic",
	level: 51,

	attacks: [
		{
			name: { ja: "エネルギーきゅうしゅう" },
			cost: [],
			effect: { ja: "自分のトラッシュのエネルギーを2枚まで選び、自分につける。" },
		},
		{
			name: { ja: "じこさいせい" },
			cost: ["Psychic"],
			effect: { ja: "自分の超エネルギーを1個トラッシュし、自分のダメージカウンターを6個とる。" },
		},
		{
			name: { ja: "サイコバーン" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698693,
				tcgplayer: 606775,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698693,
				tcgplayer: 606775,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [150],
}

export default card
