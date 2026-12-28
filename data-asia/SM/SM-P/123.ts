import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "マーシャドー" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "影の中に 潜むことが でき 人前に 姿を みせないので その存在は 幻 だった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かげのこだま" },
			cost: ["Psychic"],
			effect: { ja: "おたがいのトラッシュにあるたねポケモンをそれぞれ1枚選び、持ち主のベンチに出す。" },
		},
		{
			name: { ja: "ふいをつく" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598200,
				cardmarket: 469014,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [802],
}

export default card
