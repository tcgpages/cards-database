import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ピッピ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "満月の夜 ピッピが 集まって ダンスを 踊る様子を 見ると 幸せに なれると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ムーンフォース" },
			damage: 10,
			cost: ["Fairy"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-10」される。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601919,
				cardmarket: 552769,
			},
		},
	],
	rarity: "Promo",
	dexId: [35],
}

export default card
