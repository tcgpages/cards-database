import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "フォレトスG" },
	illustrator: "Ryota Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Basic",
	level: 35,

	attacks: [
		{
			name: { ja: "カラをばらまく" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。次の自分の番、自分は「カラをばらまく」を使えない。" },
		},
		{
			name: { ja: "ドキドキじばく" },
			damage: 80,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員にも、それぞれ10ダメージ。コインを1回投げウラなら、自分にも80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678141,
				tcgplayer: 607209,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678141,
				tcgplayer: 607209,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [205],
	suffix: "SP",
}

export default card
