import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ワルビアルEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 180,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "きずにかみつく" },
			damage: "40+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "メガトンファング" },
			damage: 130,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分の手札を1枚選び、トラッシュする。トラッシュできないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601949,
				cardmarket: 552919,
			},
		},
	],
	rarity: "Promo",
	dexId: [553],
}

export default card
