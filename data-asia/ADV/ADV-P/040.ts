import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ファウンスのアブソル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かまいたち" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗する。" },
		},
		{
			name: { ja: "ダークチャージ" },
			damage: 30,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分にダメージカウンターを1個のせる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613603,
				cardmarket: 571027,
			},
		},
	],
	rarity: "Promo",
	dexId: [359],
}

export default card
