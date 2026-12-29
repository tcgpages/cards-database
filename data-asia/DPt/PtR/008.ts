import { Card } from "../../../interfaces"
import Set from "../PtR"

const card: Card = {
	set: Set,
	name: { ja: "クレセリア" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "ひこうするときは ベールのような はねから ひかる りゅうしを だす。 みかづきのけしんと よばれている。" },
	stage: "Basic",
	level: 43,

	attacks: [
		{
			name: { ja: "みらいよち" },
			cost: ["Colorless"],
			effect: { ja: "自分または相手の山札のカードを上から5枚見て、好きな順番に入れ替えて、その山札の上にもどす。" },
		},
		{
			name: { ja: "いやしのひかり" },
			damage: 40,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "自分のポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676424,
				tcgplayer: 607919,
			},
		},
	],
	rarity: "None",
	dexId: [488],
}

export default card
