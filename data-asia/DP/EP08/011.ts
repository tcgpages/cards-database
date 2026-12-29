import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ラクライ" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "たいもうに ためた でんきを つかい きんにくを しげきすることで しゅんぱつりょくを たかめる。" },
	stage: "Basic",
	level: "18",

	attacks: [
		{
			name: { ja: "でんじスパーク" },
			cost: ["Lightning"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690692,
				tcgplayer: 609348,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690692,
				tcgplayer: 609348,
			},
		},
	],
	rarity: "None",
	dexId: [309],
}

export default card
